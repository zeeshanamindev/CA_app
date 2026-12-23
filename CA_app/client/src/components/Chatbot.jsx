import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Bot, LoaderCircle, Send, X } from "lucide-react";

const API_URL = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");
const welcome = {
  role: "assistant",
  content: "Hello! I can help with our NRI tax, startup, GST, audit, accounting, and appointment information. What would you like to know?",
};

function renderReply(content) {
  return content.split(/(\+91\s?98207\s?23829|\[[^\]]+\]\(\/[A-Za-z0-9/_#-]+\))/g).map((part, index) => {
    const markdownLink = part.match(/^\[([^\]]+)\]\((\/[A-Za-z0-9/_#-]+)\)$/);
    if (markdownLink) {
      return (
        <Link key={`link-${index}`} to={markdownLink[2]} className="font-semibold underline underline-offset-2">
          {markdownLink[1]}
        </Link>
      );
    }
    if (!part.replace(/\s/g, "").includes("+919820723829")) return part;
    return <a key={`phone-${index}`} href="tel:+919820723829" className="font-semibold underline underline-offset-2">{part}</a>;
  });
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([welcome]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [greetingVisible, setGreetingVisible] = useState(false);
  const greetingDismissed = useRef(false);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      if (!greetingDismissed.current) setGreetingVisible(true);
    }, 1400);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!greetingVisible) return undefined;
    const timer = window.setTimeout(() => setGreetingVisible(false), 6000);
    return () => window.clearTimeout(timer);
  }, [greetingVisible]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, loading, open]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  async function submit(event) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || loading) return;

    const next = [...messages, { role: "user", content: text }];
    setMessages(next);
    setDraft("");
    setError("");
    setLoading(true);

    try {
      if (!API_URL) throw new Error("Chat API URL missing hai. VITE_API_URL configure karein.");
      const response = await fetch(`${API_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next.filter((message) => message.role === "user").slice(-12) }),
      });
      const body = await response.text();
      let data = {};
      try {
        data = body ? JSON.parse(body) : {};
      } catch {
        throw new Error(`Chat API ne JSON response nahi diya (HTTP ${response.status}).`);
      }
      if (!response.ok) throw new Error(data.error || `Chat request fail hua (HTTP ${response.status}).`);
      if (typeof data.reply !== "string") throw new Error("Chat API se valid reply nahi mila.");
      setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
    } catch (requestError) {
      setError(requestError instanceof TypeError
        ? `Chat server se connect nahi ho raha (${API_URL || "VITE_API_URL missing"}).`
        : requestError.message || "Chat service abhi unavailable hai.");
    } finally {
      setLoading(false);
    }
  }

  function dismissGreeting() {
    greetingDismissed.current = true;
    setGreetingVisible(false);
  }

  function openChat() {
    dismissGreeting();
    setOpen(true);
  }

  return (
    <div className="fixed bottom-4 right-4 z-[70] sm:bottom-6 sm:right-6">
      {open ? (
        <section
          aria-label="CA firm website assistant"
          className="mb-3 flex h-[min(640px,calc(100dvh-110px))] w-[min(380px,calc(100vw-32px))] min-h-0 flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_90px_-28px_rgba(11,37,69,0.4)]"
        >
          <header className="flex shrink-0 items-center justify-between gap-2 bg-[#0b2545] px-4 py-3 text-white sm:px-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#d9a043] text-[#0b2545]"><Bot size={21} /></span>
              <div>
                <h2 className="text-sm font-semibold">Vijay R Singh &amp; Co.</h2>
                <p className="text-xs text-white/70">Website assistant</p>
              </div>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close chat" className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white"><X size={19} /></button>
          </header>

          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain bg-slate-50 px-4 py-5" aria-live="polite">
            {messages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <p className={`max-w-[88%] whitespace-pre-wrap [overflow-wrap:anywhere] rounded-2xl px-4 py-3 text-[13px] leading-relaxed ${message.role === "user" ? "rounded-br-md bg-[#0b2545] text-white" : "rounded-bl-md border border-slate-200 bg-white text-slate-800 shadow-sm"}`}>
                  {message.role === "assistant" ? renderReply(message.content) : message.content}
                </p>
              </div>
            ))}
            {loading && <div className="flex items-center gap-2 text-xs text-slate-500" role="status"><LoaderCircle className="animate-spin text-[#b47b1e]" size={15} />Thinking…</div>}
            {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs leading-relaxed text-rose-700">{error}</p>}
            <div ref={bottomRef} />
          </div>

          <form onSubmit={submit} className="shrink-0 border-t border-slate-200 bg-white p-3">
            <label htmlFor="ca-chat-message" className="sr-only">Message the assistant</label>
            <div className="flex items-end gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-2 focus-within:border-[#b47b1e] focus-within:ring-2 focus-within:ring-[#d9a043]/15">
              <textarea
                ref={inputRef}
                id="ca-chat-message"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    event.currentTarget.form?.requestSubmit();
                  }
                }}
                maxLength={4000}
                rows={1}
                placeholder="Ask about our services…"
                className="max-h-28 min-h-10 min-w-0 flex-1 resize-y bg-transparent px-2 py-2 text-[13px] text-slate-900 outline-none placeholder:text-slate-400"
              />
              <button type="submit" disabled={!draft.trim() || loading} aria-label="Send message" className="mb-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0b2545] text-white transition hover:bg-[#173d6b] disabled:cursor-not-allowed disabled:opacity-40"><Send size={16} /></button>
            </div>
            <p className="px-1 pt-2 text-center text-[10px] text-slate-400">For specific tax advice, contact the firm directly.</p>
          </form>
        </section>
      ) : greetingVisible ? (
        <aside className="absolute bottom-[calc(100%+12px)] right-0 w-[min(310px,calc(100vw-32px))] rounded-2xl border border-slate-200 bg-white p-4 shadow-xl">
          <button type="button" onClick={dismissGreeting} aria-label="Dismiss welcome message" className="absolute right-2 top-2 rounded-full p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-900"><X size={14} /></button>
          <div className="flex items-start gap-3 pr-4">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#d9a043]/20 text-[#0b2545]"><Bot size={20} /></span>
            <div>
              <p className="text-[13px] font-semibold text-[#0b2545]">Welcome!</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-500">Need help with tax, compliance, or an appointment? Ask me here.</p>
            </div>
          </div>
          <button type="button" onClick={openChat} className="ml-[52px] mt-3 inline-flex items-center rounded-full bg-[#0b2545] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#173d6b]">Start a chat</button>
        </aside>
      ) : null}

      <button type="button" onClick={() => (open ? setOpen(false) : openChat())} aria-label={open ? "Close chat" : "Chat with the firm"} aria-expanded={open} className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#0b2545] text-[#d9a043] shadow-lg shadow-[#0b2545]/25 transition hover:-translate-y-0.5 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d9a043]">
        {open ? <X size={22} /> : <Bot size={25} />}
      </button>
    </div>
  );
}
