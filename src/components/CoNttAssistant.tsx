import { Fragment, useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { BookOpen, RotateCcw, Send, Sparkles, Square, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { HERITAGE_ITEMS } from '../data/heritageData';
import { smoothScrollTo } from '../utils/smoothScroll';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
  retryQuestion?: string;
}

const STORAGE_KEY = 'ntt-co-chat-v2';

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: 'welcome-0',
    role: 'model',
    text: 'Chào bạn! Mình là Cò NTT. Mình có thể giúp bạn tra cứu sách địa chí Huế theo mã kho, gợi mở câu hỏi Đọc phản biện 3 bước, hoặc giải đáp về bản đồ địa chí GPS Huế!',
  },
];

const QUICK_PROMPTS = [
  'Khám phá sách Lễ Trai Đặng Văn Hòa',
  'Khám phá sách Huế Đẹp Như Tranh',
  'Gợi ý Đọc phản biện 3 bước',
  'Mạch Huế Map là gì?',
];

function renderInlineSegments(text: string): ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g);
  return tokens.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#142b36]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="rounded bg-[#142b36]/8 px-1 py-0.5 font-mono text-[11px] text-[#8D2315]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={idx} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

function FormattedMessageText({ text, isUser }: { text: string; isUser: boolean }) {
  if (isUser) {
    return <span className="whitespace-pre-wrap break-words">{text}</span>;
  }

  const lines = text.split(/\r?\n/);
  return (
    <div className="space-y-1.5 break-words">
      {lines.map((rawLine, i) => {
        const line = rawLine.trim();
        if (!line) {
          return <div key={i} className="h-1" aria-hidden="true" />;
        }
        if (line === '---' || line === '***') {
          return <hr key={i} className="my-1.5 border-[#172d35]/12" />;
        }
        const headingMatch = line.match(/^#{1,4}\s+(.+)$/);
        if (headingMatch) {
          return (
            <div key={i} className="pt-1 font-semibold text-[#142b36]">
              {renderInlineSegments(headingMatch[1])}
            </div>
          );
        }
        const bulletMatch = line.match(/^(?:[-*•]|\d+\.)\s+(.+)$/);
        if (bulletMatch) {
          return (
            <div key={i} className="flex items-start gap-2 pl-0.5">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#8D2315]" />
              <span className="flex-1">{renderInlineSegments(bulletMatch[1])}</span>
            </div>
          );
        }
        if (line.startsWith('> ')) {
          return (
            <blockquote
              key={i}
              className="border-l-2 border-[#b78c50] pl-2.5 italic text-[#384845]"
            >
              {renderInlineSegments(line.slice(2))}
            </blockquote>
          );
        }
        return <p key={i}>{renderInlineSegments(line)}</p>;
      })}
    </div>
  );
}

async function safeParseJson(resp: Response): Promise<{ reply?: string; error?: string }> {
  const raw = await resp.text();
  try {
    return JSON.parse(raw) as { reply?: string; error?: string };
  } catch {
    return {
      error: resp.ok
        ? 'Phản hồi từ máy chủ chưa đúng định dạng.'
        : `Máy chủ tạm thời phản hồi lỗi (${resp.status}). Vui lòng thử gửi lại.`,
    };
  }
}

export function CoNttAssistant() {
  const [open, setOpen] = useState(false);
  const [panelTab, setPanelTab] = useState<'chat' | 'books'>('chat');
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ChatMessage[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.slice(-24);
        }
      }
    } catch {
      // fallback to default
    }
    return INITIAL_MESSAGES;
  });
  const [input, setInput] = useState('');
  const [bookSearch, setBookSearch] = useState('');
  const [loading, setLoading] = useState(false);

  const bodyRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    try {
      const cleanToSave = messages.filter((m) => !m.isError).slice(-24);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cleanToSave));
    } catch {
      // ignore storage quota errors
    }
  }, [messages]);

  useEffect(() => {
    if (open && panelTab === 'chat') {
      const timer = window.setTimeout(() => {
        if (bodyRef.current) {
          bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
        }
      }, 60);
      return () => clearTimeout(timer);
    }
  }, [open, panelTab]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const scrollToBottom = () => {
    window.requestAnimationFrame(() => {
      if (bodyRef.current) {
        bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
      }
    });
  };

  const filteredBooks = useMemo(() => {
    const q = bookSearch.trim().toLocaleLowerCase('vi');
    if (!q) return HERITAGE_ITEMS;
    return HERITAGE_ITEMS.filter((b) =>
      [b.bookTitle, b.shortName, b.author, b.libCode, b.shelfLocation]
        .join(' ')
        .toLocaleLowerCase('vi')
        .includes(q)
    );
  }, [bookSearch]);

  const stopGeneration = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setLoading(false);
  };

  const sendQuestion = async (question: string) => {
    const trimmed = question.trim();
    if (!trimmed || loading) return;

    setPanelTab('chat');

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    const botId = `m-${Date.now() + 1}`;
    const placeholderBot: ChatMessage = {
      id: botId,
      role: 'model',
      text: '',
    };

    const validHistory = messages
      .filter((m) => !m.isError && m.text.trim().length > 0)
      .slice(-10)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg, placeholderBot]);
    setInput('');
    setLoading(true);
    scrollToBottom();

    const controller = new AbortController();
    abortRef.current = controller;
    const timeoutId = window.setTimeout(() => controller.abort(), 45000);

    const setBotText = (text: string, isError = false, retryQuestion?: string) => {
      setMessages((prev) =>
        prev.map((m) => (m.id === botId ? { ...m, text, isError, retryQuestion } : m))
      );
      scrollToBottom();
    };

    try {
      // 1. Primary path: low-latency SSE streaming
      let accumulated = '';
      let streamSucceeded = false;
      let explicitStreamError = '';

      try {
        const streamResp = await fetch('/api/chat/stream', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            message: trimmed,
            history: validHistory,
          }),
        });

        const contentType = streamResp.headers.get('content-type') || '';
        if (streamResp.ok && contentType.includes('text/event-stream') && streamResp.body) {
          const reader = streamResp.body.getReader();
          const decoder = new TextDecoder();
          let buffer = '';

          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });

            const events = buffer.split('\n\n');
            buffer = events.pop() ?? '';

            for (const ev of events) {
              for (const line of ev.split('\n')) {
                if (!line.startsWith('data:')) continue;
                const jsonStr = line.slice(5).trim();
                if (!jsonStr) continue;
                try {
                  const payload = JSON.parse(jsonStr) as {
                    delta?: string;
                    done?: boolean;
                    error?: string;
                  };
                  if (payload.error) {
                    explicitStreamError = payload.error;
                  }
                  if (payload.delta) {
                    accumulated += payload.delta;
                    setBotText(accumulated);
                  }
                  if (payload.done && accumulated.trim()) {
                    streamSucceeded = true;
                  }
                } catch {
                  // ignore partial frame
                }
              }
            }
          }

          if (accumulated.trim()) {
            streamSucceeded = true;
          }
        } else if (!streamResp.ok) {
          const parsedErr = await safeParseJson(streamResp);
          explicitStreamError = parsedErr.error || '';
        }
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          throw err;
        }
        // Fallback to standard JSON endpoint below
      }

      if (streamSucceeded && accumulated.trim()) {
        return;
      }

      // 2. Fallback path: standard JSON POST /api/chat
      const fallbackResp = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          message: trimmed,
          history: validHistory,
        }),
      });
      const data = await safeParseJson(fallbackResp);
      if (!fallbackResp.ok || !data.reply) {
        setBotText(
          data.error ||
            explicitStreamError ||
            'Hiện chưa thể nhận phản hồi từ AI. Bạn có thể bấm "Thử gửi lại" hoặc mở tab Tra mã sách.',
          true,
          trimmed
        );
      } else {
        setBotText(data.reply);
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setMessages((prev) =>
          prev.map((m) => {
            if (m.id !== botId) return m;
            if (m.text.trim()) return m;
            return {
              ...m,
              text: 'Yêu cầu đã dừng hoặc mất kết nối quá lâu. Bạn có thể bấm "Thử gửi lại".',
              isError: true,
              retryQuestion: trimmed,
            };
          })
        );
      } else {
        setBotText(
          'Không thể kết nối tới máy chủ Thư viện mở NTT. Vui lòng kiểm tra mạng và bấm "Thử gửi lại".',
          true,
          trimmed
        );
      }
    } finally {
      window.clearTimeout(timeoutId);
      abortRef.current = null;
      setLoading(false);
      scrollToBottom();
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuestion(input);
  };

  const handleReset = () => {
    stopGeneration();
    setMessages(INITIAL_MESSAGES);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <>
      {/* Floating Stork Mascot Button — always accessible above all sections and modals */}
      <motion.button
        type="button"
        whileHover={{ y: -4, scale: 1.03 }}
        whileTap={{ scale: 0.93 }}
        transition={{ type: 'spring', stiffness: 380, damping: 24 }}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Đóng trợ lý AI Cò NTT' : 'Mở trợ lý AI Cò NTT'}
        aria-expanded={open}
        className="print:hidden fixed right-4 bottom-4 z-[70] flex items-center gap-2 bg-transparent p-0 sm:right-6 sm:bottom-5"
      >
        {!open && (
          <span className="hidden sm:inline-block rounded-full border border-[#172d35]/15 bg-[#fbf9f5] px-3.5 py-1.5 text-xs font-medium text-[#172d35] shadow-md">
            Hỏi Cò NTT về Huế &amp; Đọc phản biện
          </span>
        )}
        <motion.svg
          animate={open ? { y: 0 } : { y: [0, -5, 0] }}
          transition={
            open
              ? { duration: 0.25 }
              : { repeat: Infinity, duration: 3.4, ease: 'easeInOut' }
          }
          className="h-[70px] w-[62px] drop-shadow-md sm:h-[84px] sm:w-[76px]"
          viewBox="0 0 100 110"
          role="img"
          aria-label="Linh vật Cò NTT"
        >
          <ellipse cx="51" cy="91" rx="25" ry="6" fill="#142b36" opacity=".12" />
          <path d="M35 44 Q23 29 28 15 Q40 18 46 35" fill="#fffaf0" stroke="#263d42" strokeWidth="2" />
          <path d="M65 43 Q79 28 72 15 Q60 19 55 36" fill="#fffaf0" stroke="#263d42" strokeWidth="2" />
          <ellipse cx="50" cy="61" rx="27" ry="31" fill="#fffaf0" stroke="#263d42" strokeWidth="2.2" />
          <path d="M34 68 Q49 48 67 67 Q62 87 49 88 Q37 86 34 68" fill="#e9e2d4" />
          <path d="M43 35 Q40 18 52 12 Q66 9 70 24 Q72 39 59 46" fill="#fffaf0" stroke="#263d42" strokeWidth="2.2" />
          <path d="M67 26 Q82 26 93 32 Q80 37 68 35" fill="#d9a24e" stroke="#263d42" strokeWidth="1.7" />
          <circle cx="54" cy="27" r="2.8" fill="#263d42" />
          <circle cx="55" cy="26" r=".8" fill="#fff" />
          <path d="M48 37 Q54 42 60 37" fill="none" stroke="#b76f61" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M35 55 Q19 57 18 72 Q29 77 42 67" fill="#fffaf0" stroke="#263d42" strokeWidth="2" />
          <path d="M49 91 L46 101 M59 91 L62 101" stroke="#d49b48" strokeWidth="3" strokeLinecap="round" />
          <path d="M39 102 L48 102 M58 102 L67 102" stroke="#263d42" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M37 15 Q48 2 63 13" fill="none" stroke="#b78c50" strokeWidth="4" strokeLinecap="round" />
          <circle cx="68" cy="52" r="3" fill="#d58b7a" opacity=".65" />
        </motion.svg>
      </motion.button>

      {/* Always-accessible Chat Drawer (Responsive 100dvh safe on all devices) */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="print:hidden fixed right-3 bottom-22 z-[80] flex h-[min(560px,calc(100dvh-6.75rem))] w-[min(410px,calc(100vw-24px))] flex-col overflow-hidden rounded-3xl border border-[#172d35]/20 bg-[#fbf9f5] shadow-2xl sm:right-6 sm:bottom-28"
            role="dialog"
            aria-label="Trợ lý AI Cò NTT"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-2 bg-[#142b36] px-4 py-3 text-white">
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold">Cò NTT · Trợ lý Học thuật</div>
                <div className="truncate text-[11px] text-[#c3cec8]">
                  Tra cứu sách NTT &amp; Đọc phản biện
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={handleReset}
                  title="Làm mới cuộc trò chuyện"
                  aria-label="Làm mới cuộc trò chuyện"
                  className="grid h-8 w-8 place-items-center rounded-full text-white/85 hover:bg-white/10"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Đóng khung chat"
                  className="grid h-8 w-8 place-items-center rounded-full text-white/85 hover:bg-white/10"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Dual Access Mode Bar: Chat AI vs Instant Library Lookup */}
            <div className="flex items-center gap-1 border-b border-[#172d35]/10 bg-[#f3ede0] px-3 py-1.5">
              <button
                type="button"
                onClick={() => setPanelTab('chat')}
                className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full py-1.5 text-xs font-semibold transition-colors ${
                  panelTab === 'chat'
                    ? 'bg-[#142b36] text-white'
                    : 'text-[#4f5d59] hover:text-[#142b36]'
                }`}
              >
                <Sparkles className="h-3.5 w-3.5" />
                Trò chuyện AI
              </button>
              <button
                type="button"
                onClick={() => setPanelTab('books')}
                className={`inline-flex flex-1 items-center justify-center gap-1.5 rounded-full py-1.5 text-xs font-semibold transition-colors ${
                  panelTab === 'books'
                    ? 'bg-[#6B2D5C] text-white'
                    : 'text-[#4f5d59] hover:text-[#142b36]'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                Tra mã sách ({HERITAGE_ITEMS.length})
              </button>
            </div>

            {panelTab === 'chat' ? (
              <>
                <div ref={bodyRef} className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 8, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                        msg.role === 'user'
                          ? 'self-end bg-[#142b36] text-white'
                          : msg.isError
                            ? 'self-start border border-[#8D2315]/25 bg-[#FDF2F0] text-[#6E1A0F]'
                            : 'self-start border border-[#172d35]/10 bg-[#efeae0] text-[#172d35]'
                      }`}
                    >
                      {msg.role === 'model' && !msg.text && loading ? (
                        <span className="italic text-[#5c7068]">Cò NTT đang suy nghĩ...</span>
                      ) : (
                        <FormattedMessageText text={msg.text} isUser={msg.role === 'user'} />
                      )}

                      {msg.isError && msg.retryQuestion && (
                        <div className="mt-2 flex flex-wrap gap-1.5 border-t border-[#8D2315]/15 pt-2">
                          <button
                            type="button"
                            onClick={() => sendQuestion(msg.retryQuestion!)}
                            className="rounded-full bg-[#8D2315] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#6E1A0F]"
                          >
                            Thử gửi lại
                          </button>
                          <button
                            type="button"
                            onClick={() => setPanelTab('books')}
                            className="rounded-full border border-[#172d35]/20 bg-white px-3 py-1 text-[11px] font-semibold text-[#142b36] hover:bg-[#f4efe3]"
                          >
                            Tra mã sách ngay
                          </button>
                        </div>
                      )}
                    </motion.div>
                  ))}

                  <div className="mt-1 flex flex-wrap gap-1.5">
                    {QUICK_PROMPTS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        disabled={loading}
                        onClick={() => sendQuestion(q)}
                        className="rounded-full border border-[#172d35]/15 bg-white px-3 py-1.5 text-[11px] font-medium text-[#172d35] hover:border-[#b78c50] disabled:opacity-50"
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </div>

                <form
                  onSubmit={handleSubmit}
                  className="flex items-center gap-2 border-t border-[#172d35]/12 bg-[#fbf9f5] p-3"
                >
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Đặt câu hỏi về văn hóa Huế, sách..."
                    className="min-w-0 flex-1 rounded-full border border-[#172d35]/20 bg-white px-4 py-2 text-xs text-[#172d35]"
                  />
                  {loading ? (
                    <button
                      type="button"
                      onClick={stopGeneration}
                      aria-label="Dừng trả lời"
                      title="Dừng trả lời"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#8D2315] text-white hover:bg-[#6E1A0F]"
                    >
                      <Square className="h-3.5 w-3.5 fill-current" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={!input.trim()}
                      aria-label="Gửi câu hỏi"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#b78c50] text-[#142b36] hover:bg-[#caa166] disabled:opacity-50"
                    >
                      <Send className="h-3.5 w-3.5" />
                    </button>
                  )}
                </form>
              </>
            ) : (
              <div className="flex flex-1 flex-col overflow-hidden">
                <div className="border-b border-[#172d35]/10 p-3">
                  <input
                    type="text"
                    value={bookSearch}
                    onChange={(e) => setBookSearch(e.target.value)}
                    placeholder="Tìm tên sách, tác giả hoặc mã NTT-HUE-..."
                    className="w-full rounded-full border border-[#172d35]/20 bg-white px-3.5 py-2 text-xs text-[#172d35]"
                  />
                </div>
                <div className="flex-1 space-y-2.5 overflow-y-auto p-3">
                  {filteredBooks.map((book) => (
                    <div
                      key={book.id}
                      className="rounded-2xl border border-[#172d35]/12 bg-white p-3 text-xs shadow-2xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-bold text-[#6B2D5C]">
                          {book.libCode}
                        </span>
                        <span className="text-[10.5px] text-[#5c7068]">
                          Còn {book.availableCopies}/{book.totalCopies} bản
                        </span>
                      </div>
                      <h4 className="mt-1 font-serif text-sm font-semibold text-[#142b36]">
                        {book.bookTitle}
                      </h4>
                      <p className="mt-0.5 text-[11px] text-[#4f5d59]">{book.shelfLocation}</p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        <button
                          type="button"
                          onClick={() => sendQuestion(`Hãy tóm tắt và gợi mở Đọc phản biện cho cuốn "${book.bookTitle}" (${book.libCode})`)}
                          className="rounded-full bg-[#142b36] px-3 py-1 text-[11px] font-semibold text-white hover:bg-[#234554]"
                        >
                          Hỏi Cò NTT
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setOpen(false);
                            smoothScrollTo('#tram-doc');
                          }}
                          className="rounded-full border border-[#172d35]/20 bg-[#faf8f4] px-3 py-1 text-[11px] font-semibold text-[#142b36] hover:bg-[#efeae0]"
                        >
                          Đến Trạm Đọc
                        </button>
                      </div>
                    </div>
                  ))}
                  {filteredBooks.length === 0 && (
                    <p className="py-6 text-center text-xs text-[#5c7068]">
                      Không tìm thấy tài liệu phù hợp từ khóa này.
                    </p>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
