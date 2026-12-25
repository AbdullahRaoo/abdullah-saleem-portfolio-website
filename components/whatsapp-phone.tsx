import type { Project } from "@/lib/projects";

/**
 * A phone with a WhatsApp conversation on it, drawn in HTML so the text stays
 * sharp and readable at card size.
 *
 * The messages are a client's real bot conversation translated into English; the
 * original Spanish screenshot is on the project page. The words must stay a
 * faithful translation: add nothing the bot did not say.
 *
 * WhatsApp's own dark colours are fixed values on purpose. It is a picture of
 * another app, so it does not follow the site's theme.
 */
export function WhatsAppPhone({
  chat,
  contact,
  full = false,
}: {
  chat: NonNullable<Project["chat"]>;
  contact: string;
  /** Show the whole phone. Cards let the bottom run off the edge instead. */
  full?: boolean;
}) {
  return (
    <div
      className={`w-full max-w-[330px] overflow-hidden border-[6px] border-[#23292c] bg-[#0b141a] text-[#e9edef] shadow-[0_18px_40px_rgb(0_0_0/0.35)] ${
        full ? "rounded-[2.2rem]" : "rounded-t-[2.2rem] border-b-0"
      }`}
    >
      <div className="flex items-center justify-between px-6 pb-1 pt-2.5 text-[11px] font-semibold" aria-hidden="true">
        <span>4:07</span>
        <span className="h-4 w-16 rounded-full bg-black" />
        <svg viewBox="0 0 24 12" className="h-2.5 w-5" fill="none" stroke="currentColor">
          <rect x="0.75" y="0.75" width="19" height="10.5" rx="3" />
          <rect x="3" y="3" width="13" height="6" rx="1.2" fill="currentColor" stroke="none" />
          <path d="M22 4.2v3.6" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </div>

      <div className="flex items-center gap-2.5 bg-[#1f2c33] px-3 py-2">
        <svg viewBox="0 0 24 24" className="size-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 5l-7 7 7 7" />
        </svg>
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#00a884] text-white" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
            <path d="M12 5v14M5 12h14" />
          </svg>
        </span>
        <p className="min-w-0 flex-1 leading-tight">
          <span className="block truncate text-[14px] font-semibold">{contact}</span>
          <span className="block text-[11px] text-[#9fb0b8]">online</span>
        </p>
        <svg viewBox="0 0 24 24" className="size-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 4h4l1.6 4.4-2.3 1.7a12 12 0 0 0 5.6 5.6l1.7-2.3L20 15v4a1.5 1.5 0 0 1-1.6 1.5A15.6 15.6 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4z" />
        </svg>
      </div>

      <div className="flex flex-col gap-2 px-2.5 py-3 text-[13px] leading-[1.38]">
        {chat.map(({ question, answer, time }) => (
          <div key={question} className="contents">
            <p className="max-w-[84%] self-end rounded-lg rounded-tr-none bg-[#005c4b] px-2.5 py-1.5">
              {question}
              <span className="ml-2 inline-flex translate-y-0.5 items-center gap-1 text-[10.5px] text-[#b9d6cf]">
                {time}
                <svg viewBox="0 0 18 11" className="h-2 w-3.5 text-[#53bdeb]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M1 6l3.2 3.4L11 1.5M8 9l.6.4L16 1.5" />
                </svg>
              </span>
            </p>
            <p className="max-w-[88%] self-start rounded-lg rounded-tl-none bg-[#202c33] px-2.5 py-1.5">
              {answer}
              <span className="ml-2 inline-block translate-y-0.5 text-[10.5px] text-[#9fb0b8]">{time}</span>
            </p>
          </div>
        ))}
      </div>

      {full ? (
        <div className="flex items-center gap-2 px-2.5 pb-4 pt-1" aria-hidden="true">
          <span className="flex-1 rounded-full bg-[#1f2c33] px-4 py-2 text-[13px] text-[#9fb0b8]">Message</span>
          <span className="grid size-9 place-items-center rounded-full bg-[#00a884] text-white">
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor">
              <path d="M3 20.5v-6.8l9-1.7-9-1.7V3.5L22 12z" />
            </svg>
          </span>
        </div>
      ) : null}
    </div>
  );
}
