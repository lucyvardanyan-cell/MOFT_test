/**
 * Floating AI Assistant — mounted once at the app root so it's available on
 * every view (Global Monitor, Risk Intelligence, Dependencies, …).
 *
 * Design source: Figma node 1594:9773 (file QHDdbhUxZcY9A9VhDtA0aK).
 * The expanded panel matches the Figma spec (432px white card wrapped in a
 * #8cb2c4 frame). The collapsed state (a circular sparkles trigger button)
 * is a sensible default — the design only ships the open state.
 *
 * Sits at bottom-end with z-45 so it stays above the sidebar (z-40) and the
 * search-results overlay (z-20), but below the risk-detail modal (z-50).
 */
import { useEffect, useRef, useState } from "react";
import { X, RotateCcw, ArrowUp } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
// Brand sparkles icon for the panel header — exported from the Figma design
// system (file QHDdbhUxZcY9A9VhDtA0aK, asset "Sparkles--Streamline-Lucide
// (3) 1"). Carries an inline linear-gradient stroke (#8CB2C4 → #E1C89B →
// #D5B272) that lucide-react's <Sparkles> can't reproduce, so we inject the
// raw markup directly instead of rendering it as an <img>.
import sparklesSvg from "../../assets/ai/sparkles.svg?raw";
// Iridescent 3D orb — the canonical AI Assistant trigger icon from the
// designer. Used only on the collapsed/floating button (the open panel keeps
// the line sparkle in its header).
import aiOrbUrl from "../../assets/ai/ai-orb.png";

/** Inline-renders the Figma sparkles SVG at the requested size. The SVG's
 *  internal viewBox already self-scales; we just constrain the wrapper. */
function SparklesIcon({ size }: { size: number }) {
  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size, display: "inline-block" }}
      dangerouslySetInnerHTML={{ __html: sparklesSvg }}
    />
  );
}

interface ChatMessage {
  id: number;
  /** "user" — typed by the operator. "assistant" — placeholder mock response. */
  role: "user" | "assistant";
  text: string;
}

let nextMessageId = 1;

export default function AIChat() {
  const { t, isRTL } = useLanguage();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // When new messages come in, scroll to the bottom of the conversation.
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  // Focus the input when the panel opens.
  useEffect(() => {
    if (open) {
      // Defer one tick so the input has mounted before .focus() lands.
      setTimeout(() => inputRef.current?.focus(), 0);
    }
  }, [open]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    const userMsg: ChatMessage = { id: nextMessageId++, role: "user", text: trimmed };
    // Mock response — until we wire a real backend, every user message gets
    // the same canned reply so users see the chat surface working.
    const aiMsg: ChatMessage = { id: nextMessageId++, role: "assistant", text: t("ai.placeholderResponse") };
    setMessages((prev) => [...prev, userMsg, aiMsg]);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleReset = () => {
    setMessages([]);
    setInput("");
    inputRef.current?.focus();
  };

  /* ── Collapsed: orb trigger button ──────────────────────────────────── */
  if (!open) {
    // The orb PNG has its own iridescent shape, soft glow, and drop shadow
    // baked in — render it bare (no surrounding circle/shadow) so it looks
    // identical to the design asset. Hover/active states are conveyed via a
    // gentle scale so we don't disturb the artwork.
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t("ai.open")}
        className="fixed bottom-[24px] end-[24px] z-[45] size-[64px] flex items-center justify-center hover:scale-105 active:scale-95 transition-transform duration-200 focus:outline-none focus-visible:outline-2 focus-visible:outline-[#c39136] rounded-full"
      >
        <img
          src={aiOrbUrl}
          alt=""
          aria-hidden="true"
          className="block w-full h-full select-none pointer-events-none"
          draggable={false}
        />
      </button>
    );
  }

  /* ── Expanded: the full chat panel ──────────────────────────────────── */
  return (
    <div
      className="fixed bottom-[24px] end-[24px] z-[45] bg-[#8cb2c4] rounded-[26px] pt-[16px] pb-[6px] px-[6px] flex flex-col gap-[6px] items-start drop-shadow-[0px_12px_6px_rgba(70,89,98,0.2)]"
      role="dialog"
      aria-label={t("ai.title")}
    >
      {/* Header row — sparkles + title on the start side, reset + close on end */}
      <div className="flex items-center justify-between px-[8px] w-full">
        <div className="flex gap-[4px] items-center px-[8px]">
          <SparklesIcon size={20} />
          <p
            className="font-['Noto_Sans:Medium',sans-serif] font-medium leading-[16px] text-[12px] text-white"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          >
            {t("ai.title")}
          </p>
        </div>
        <div className="flex gap-[16px] items-center">
          <button
            type="button"
            onClick={handleReset}
            aria-label={t("ai.reset")}
            className="size-[16px] flex items-center justify-center text-white/90 hover:text-white transition-colors"
          >
            <RotateCcw size={16} />
          </button>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={t("ai.close")}
            className="size-[16px] flex items-center justify-center text-white/90 hover:text-white transition-colors"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Inner white chat card */}
      <div className="bg-white rounded-[24px] p-[16px] w-[432px] flex flex-col gap-[16px] drop-shadow-[0px_8px_4px_rgba(173,174,183,0.04)]">
        {/* Conversation area — welcome bubble + any exchanged messages.
            Capped at ~280px so very long conversations scroll instead of
            pushing the input off-screen. */}
        <div
          ref={scrollRef}
          className="flex flex-col gap-[12px] max-h-[280px] overflow-y-auto"
        >
          {/* Welcome bubble — always shown; greying past the chat-bubble border tint. */}
          <div className="bg-[rgba(140,178,196,0.13)] rounded-[24px] p-[16px] shadow-[0px_8px_8px_0px_rgba(173,174,183,0.04)]">
            <p
              className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] text-[#364153] text-[14px] tracking-[-0.42px]"
              style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
            >
              {t("ai.welcome")}
            </p>
          </div>

          {/* Exchanged messages. User on the end side (mirrors in RTL); AI on the start side. */}
          {messages.map((m) => {
            const isUser = m.role === "user";
            return (
              <div
                key={m.id}
                className={`flex ${isUser ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-[18px] px-[14px] py-[10px] ${
                    isUser
                      ? "bg-[#8cb2c4] text-white"
                      : "bg-[rgba(140,178,196,0.13)] text-[#364153]"
                  }`}
                >
                  <p
                    className="font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] text-[14px] tracking-[-0.42px] [word-break:break-word]"
                    style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
                  >
                    {m.text}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Divider — matches Figma's grey hairline between conversation and input. */}
        <div className="h-[1px] w-full bg-[#e0e0e0]" />

        {/* Input row */}
        <div className="flex gap-[24px] items-center w-full">
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t("ai.placeholder")}
            className="flex-1 min-w-0 bg-transparent border-none outline-none font-['Noto_Sans:Regular',sans-serif] font-normal leading-[20px] text-[14px] text-[#364153] tracking-[-0.42px] placeholder:text-[#8f8f8f]"
            style={{ fontVariationSettings: "'CTGR' 0, 'wdth' 100" }}
          />
          <button
            type="button"
            onClick={handleSend}
            disabled={!input.trim()}
            aria-label={t("ai.send")}
            className="shrink-0 size-[32px] rounded-[12px] bg-[#c39136] flex items-center justify-center hover:bg-[#b3811f] active:scale-95 transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {/* ArrowUp visually reads "send" and stays neutral in both LTR and RTL
                (no mirroring needed for vertical-arrow icons). */}
            <ArrowUp size={16} className="text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
