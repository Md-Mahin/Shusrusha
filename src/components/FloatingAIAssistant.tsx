import { useEffect, useId, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Bot, Maximize2, Send, Sparkles, User, X } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import {
  PORTAL_AI_CONFIG,
  type ChatMessage,
  getPortalAssistantReply,
} from "../utils/aiDemoChat";
import type { PortalRole } from "../utils/userProfile";

function inferRoleFromPath(pathname: string): PortalRole {
  if (pathname.startsWith("/doctor")) return "doctor";
  if (pathname.startsWith("/pharmacy")) return "pharmacy";
  if (pathname.startsWith("/supplier")) return "supplier";
  if (pathname.startsWith("/ambulance")) return "ambulance";
  return "patient";
}

export default function FloatingAIAssistant({ role }: { role?: PortalRole }) {
  const { pathname } = useLocation();
  const { t, isBn } = useLanguage();
  const dialogId = useId();
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);

  const activeRole = role ?? inferRoleFromPath(pathname);
  const config = PORTAL_AI_CONFIG[activeRole];

  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [conversations, setConversations] = useState<Partial<Record<PortalRole, ChatMessage[]>>>({});
  const conversation = conversations[activeRole] ?? [];

  const supportsPopover =
    typeof HTMLElement !== "undefined" &&
    Object.hasOwn(HTMLElement.prototype, "popover");

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleToggle = (ev: Event) => {
      const toggleEvent = ev as ToggleEvent;
      setIsOpen(toggleEvent.newState === "open");
    };

    dialog.addEventListener("toggle", handleToggle);
    return () => dialog.removeEventListener("toggle", handleToggle);
  }, []);

  // Hide when already viewing the full AI Assistant page
  if (pathname === "/patient/ai-assistant") {
    return null;
  }

  function closePopup() {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (supportsPopover && dialog.matches(":popover-open")) {
      dialog.hidePopover();
    } else {
      setIsOpen(false);
    }
  }

  function handleSend(text = message) {
    const trimmed = text.trim();
    if (!trimmed) return;

    const reply = getPortalAssistantReply(activeRole, trimmed, isBn);
    setConversations((prev) => ({
      ...prev,
      [activeRole]: [
        ...(prev[activeRole] ?? []),
        { role: "user", text: trimmed },
        { role: "assistant", text: reply },
      ],
    }));
    setMessage("");
  }

  return (
    <>
      <button
        type="button"
        popoverTarget={supportsPopover ? dialogId : undefined}
        onClick={!supportsPopover ? () => setIsOpen((v) => !v) : undefined}
        aria-expanded={isOpen}
        aria-controls={dialogId}
        aria-label={t(config.titleEn, config.titleBn)}
        className="fixed bottom-20 md:bottom-6 right-5 md:right-6 z-40 inline-flex items-center gap-2.5 bg-[#087F68] hover:bg-[#066855] text-white font-bold text-sm px-4 py-3.5 rounded-full shadow-[0_10px_28px_rgba(8,127,104,0.35)] border border-white/20 transition-all hover:scale-[1.03] active:scale-[0.98] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#087F68]"
      >
        <span className="relative flex items-center justify-center w-7 h-7 rounded-full bg-white/15">
          <Bot size={18} />
          <Sparkles size={10} className="absolute -top-0.5 -right-0.5 text-amber-300" />
        </span>
        <span className="pr-1">{t(config.titleEn, config.titleBn)}</span>
      </button>

      <dialog
        ref={dialogRef}
        id={dialogId}
        popover={supportsPopover ? "manual" : undefined}
        open={!supportsPopover && isOpen ? true : undefined}
        data-fallback-open={!supportsPopover && isOpen ? "true" : undefined}
        aria-labelledby={titleId}
        className="ai-floating-dialog w-[calc(100vw-2rem)] sm:w-[390px] max-h-[75vh] bg-white border border-[#DCEAE4] rounded-2xl shadow-2xl overflow-hidden text-[#172D2A]"
      >
        {/* Header with Optional Full-Page link and visible Close control */}
        <div className="bg-[#087F68] text-white px-4 py-3.5 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <Bot size={18} />
            </div>
            <div className="min-w-0">
              <h2 id={titleId} className="text-sm font-bold truncate">
                {t(config.titleEn, config.titleBn)}
              </h2>
              <p className="text-[11px] text-green-100 truncate">
                {t(config.subtitleEn, config.subtitleBn)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {config.fullViewPath && (
              <Link
                to={config.fullViewPath}
                onClick={closePopup}
                title={t("Open full page", "পূর্ণ পেজে খুলুন")}
                className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/15 hover:bg-white/25 text-white px-2.5 py-1.5 rounded-lg transition"
              >
                <Maximize2 size={13} />
                <span>{t("Full View", "বড় পর্দা")}</span>
              </Link>
            )}

            <button
              type="button"
              popoverTarget={supportsPopover ? dialogId : undefined}
              popoverTargetAction={supportsPopover ? "hide" : undefined}
              onClick={!supportsPopover ? closePopup : undefined}
              aria-label={t("Close", "বন্ধ করুন")}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/25 text-white transition cursor-pointer"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        {/* Conversation Area */}
        <div className="flex-1 min-h-[240px] max-h-[340px] overflow-y-auto p-4 space-y-3 bg-[#F5FAF8]/60">
          {conversation.length === 0 ? (
            <div className="space-y-3">
              <div className="bg-white border border-[#E7EFEB] rounded-2xl p-3.5 text-xs text-gray-600 leading-relaxed">
                {t(config.greetingEn, config.greetingBn)}
              </div>

              <div className="space-y-1.5">
                {config.suggestions.map((item) => {
                  const label = t(item.en, item.bn);
                  return (
                    <button
                      key={item.en}
                      type="button"
                      onClick={() => handleSend(label)}
                      className="w-full text-left text-xs bg-white border border-[#E7EFEB] hover:border-[#087F68]/40 hover:bg-[#E5F5EF]/40 px-3 py-2.5 rounded-xl text-gray-700 transition cursor-pointer"
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            conversation.map((item, idx) => (
              <div
                key={idx}
                className={`flex gap-2 ${
                  item.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {item.role === "assistant" && (
                  <div className="bg-[#E5F5EF] text-[#087F68] p-1.5 rounded-lg h-fit shrink-0">
                    <Bot size={15} />
                  </div>
                )}

                <div
                  className={`max-w-[82%] px-3 py-2.5 rounded-2xl text-xs leading-relaxed ${
                    item.role === "user"
                      ? "bg-[#087F68] text-white"
                      : "bg-white border border-[#E7EFEB] text-gray-700"
                  }`}
                >
                  {item.text}
                </div>

                {item.role === "user" && (
                  <div className="bg-blue-50 text-blue-600 p-1.5 rounded-lg h-fit shrink-0">
                    <User size={15} />
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Input Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-3 bg-white border-t border-[#E7EFEB] flex items-center gap-2 shrink-0"
        >
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={t(config.placeholderEn, config.placeholderBn)}
            className="flex-1 min-w-0 bg-[#F5FAF8] rounded-xl px-3.5 py-2.5 outline-none text-xs text-gray-800 placeholder-gray-400"
          />
          <button
            type="submit"
            disabled={!message.trim()}
            aria-label={t("Send message", "বার্তা পাঠান")}
            className="bg-[#087F68] hover:bg-[#066855] text-white p-2.5 rounded-xl disabled:opacity-40 transition cursor-pointer shrink-0"
          >
            <Send size={16} />
          </button>
        </form>
      </dialog>
    </>
  );
}
