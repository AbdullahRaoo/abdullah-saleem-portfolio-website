"""Cut the portrait out of its background.

    python scripts/prepare-portrait.py assets/source/portrait-2026.webp public/portrait-cutout.webp

Needs: torch, transformers, pymatting, opencv-python, pillow (all run locally, nothing is uploaded).

  1. A human-parsing model labels every pixel: background, face, hair, clothes and so on. It
     knows what an eye or a grey lapel is, so neither can be mistaken for the grey wall.
  2. That gives a trimap: surely him, surely wall, and a narrow unknown band along the outline.
     The band is wide at the hair, where strands need it, and thin at skin and suit.
  3. Closed-form matting solves only the unknown band.
  4. Foreground colours are re-estimated there, so no wall colour is left on the strands.
"""
import sys

import cv2
import numpy as np
import torch
from PIL import Image
from pymatting import estimate_alpha_cf, estimate_foreground_ml
from transformers import SegformerForSemanticSegmentation

src, dst = sys.argv[1], sys.argv[2]
OUT = 1100
im = Image.open(src).convert("RGB")
rgb = np.asarray(im)
H, W = rgb.shape[:2]

# ---- 1. parse
model = SegformerForSemanticSegmentation.from_pretrained("fashn-ai/fashn-human-parser").eval()
names = model.config.id2label
x = cv2.resize(rgb, (768, 768), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
x = (x - [0.485, 0.456, 0.406]) / [0.229, 0.224, 0.225]
with torch.no_grad():
    logits = model(torch.from_numpy(x).permute(2, 0, 1)[None].float()).logits
prob = torch.nn.functional.interpolate(logits, (H, W), mode="bicubic").softmax(1)[0].numpy()
label = prob.argmax(0)
bg_id = next(i for i, n in names.items() if n.lower() == "background")
hair_id = next(i for i, n in names.items() if n.lower() == "hair")
print({names[i]: round(float((label == i).mean()), 3) for i in np.unique(label)})

# ---- one solid person, no holes
face_id = next(i for i, n in names.items() if n.lower() == "face")
person = (label != bg_id).astype(np.uint8)
_, lab, st, _ = cv2.connectedComponentsWithStats(person)
person = (lab == 1 + st[1:, cv2.CC_STAT_AREA].argmax()).astype(np.uint8)
contours, _ = cv2.findContours(person, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
person = cv2.drawContours(np.zeros_like(person), contours, -1, 1, cv2.FILLED)


# ---- 2. trimap
def disk(r):
    return cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))


# Replicated borders: he runs off the bottom of the frame, which is not an outline.
def grow(m, r):
    return cv2.dilate(m, disk(r), borderType=cv2.BORDER_REPLICATE)


def shrink(m, r):
    return 1 - grow(1 - m, r)


hair = (label == hair_id).astype(np.uint8)
near_hair = grow(hair, 34) > 0
sure_fg = np.where(grow(hair, 12) > 0, shrink(person, 20), shrink(person, 5))
sure_bg = np.where(near_hair, 1 - grow(person, 30), 1 - grow(person, 6))
trimap = np.full((H, W), 0.5)
trimap[sure_fg > 0] = 1
trimap[sure_bg > 0] = 0

# Hair is black and the wall is light grey, so inside the hair band a bright, colourless pixel
# with nothing dark beside it is plain wall. Saying so leaves only real strands to be solved.
lab_c = cv2.cvtColor(rgb, cv2.COLOR_RGB2LAB).astype(np.float32)
L, chroma = lab_c[..., 0], np.hypot(lab_c[..., 1] - 128, lab_c[..., 2] - 128)
wall_L = cv2.GaussianBlur(np.where(sure_bg > 0, L, 0), (0, 0), 40) / np.maximum(
    cv2.GaussianBlur((sure_bg > 0).astype(np.float32), (0, 0), 40), 1e-3
)
darkest = cv2.erode(L, disk(1))
plain_wall = near_hair & (trimap == 0.5) & (darkest > wall_L - 16) & (chroma < 14)
trimap[plain_wall] = 0

# ---- 3 and 4. matte, then clean colours
img = rgb.astype(np.float64) / 255
alpha = estimate_alpha_cf(img, trimap)
alpha = np.clip((alpha - 0.04) / 0.92, 0, 1)

# Near the outline of the hair, a pixel can be no more opaque than its brightness allows: as
# light as the wall means all wall, as dark as hair (up to a soft highlight, L 72) means all hair.
rim = near_hair & (shrink(person, 48) == 0) & (chroma < 12)
rim = cv2.GaussianBlur((rim & (label != face_id)).astype(np.float32), (0, 0), 1.0)
ceiling = np.clip((wall_L - 8 - L) / (wall_L - 8 - 72), 0, 1)
alpha = np.minimum(alpha, 1 - rim * (1 - ceiling))
fg = estimate_foreground_ml(img, alpha)

rgba = (np.dstack([fg, alpha]).clip(0, 1) * 255).round().astype(np.uint8)
Image.fromarray(rgba, "RGBA").resize((OUT, OUT), Image.LANCZOS).save(dst, "WEBP", quality=86, alpha_quality=95, method=6)
if len(sys.argv) > 3:
    Image.fromarray((trimap * 255).astype(np.uint8)).save(sys.argv[3])
print("wrote", dst)
