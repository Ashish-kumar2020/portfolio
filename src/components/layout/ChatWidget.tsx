
import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!message.trim()) return;

    // Temporary contact fallback until AI integration.
    const subject = encodeURIComponent("Portfolio enquiry");
    const body = encodeURIComponent(message.trim());

    window.location.href =
      `mailto:hello@example.com?subject=${subject}&body=${body}`;

    setMessage("");
  };

  return (
    <div className="fixed bottom-6 right-6 z-60">
      {isOpen && (
        <div className="mb-4 w-[min(350px,calc(100vw-32px))] overflow-hidden rounded-2xl border border-border bg-white shadow-xl">

          {/* Header */}
          <div className="flex items-center justify-between bg-primary p-5 text-white">
            <div>
              <h3 className="font-semibold">Let's connect</h3>
              <p className="mt-1 text-xs text-white/70">
                Usually happy to discuss new ideas.
              </p>
            </div>

            <button
              type="button"
              aria-label="Close chat"
              onClick={() => setIsOpen(false)}
              className="rounded-full p-2 hover:bg-white/10"
            >
              <X size={20} />
            </button>
          </div>

          {/* Content */}
          <div className="p-5">
            <div className="rounded-xl bg-surface p-4 text-sm leading-6 text-text-secondary">
              Hi! Thanks for visiting my portfolio.
              Have a question or an opportunity? Send me a message.
            </div>

            <form onSubmit={handleSubmit} className="mt-4">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your message..."
                rows={3}
                className="w-full resize-none rounded-xl border border-border p-3 text-sm outline-none focus:border-secondary"
              />

              <button
                type="submit"
                disabled={!message.trim()}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3 text-sm font-medium text-white transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-50"
              >
                Send message
                <Send size={15} />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Floating trigger */}
      <button
        type="button"
        aria-label={isOpen ? "Close chat" : "Open chat"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-lg transition-transform hover:scale-105 hover:bg-secondary"
      >
        {isOpen ? <X size={23} /> : <MessageCircle size={23} />}
      </button>
    </div>
  );
}
