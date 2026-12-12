import { useRef, useState, type FormEvent } from 'react';
import { RotateCcw, X, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    role: 'model',
    text: 'Chào bạn! Mình là Cò NTT. Mình có thể giúp bạn tra cứu sách địa chí Huế theo mã kho, gợi mở câu hỏi Đọc phản biện 3 bước, hoặc giải đáp về bản đồ di sản Huế sau sắp xếp hành chính!',
  },
];

const QUICK_PROMPTS = [
  'Giới thiệu về Nguyễn Trường Tộ',
  'Khung Đọc phản biện 3 bước là gì?',
  'Bản đồ Huế sau sáp nhập có những phường nào?',
  'Gợi ý chủ đề Podcast Chuyện Cố đô',
];

export function CoNttAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bodyRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    setTimeout(() => {
      if (bodyRef.current) {
        bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
      }
    }, 40);
  };

  const sendQuestion = async (question: string) => {
    const trimmed = question.trim();
    if (!trimmed || loading) return;

    const nextMessages: ChatMessage[] = [...messages, { role: 'user', text: trimmed }];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);
    scrollToBottom();

    try {
      const resp = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: nextMessages.slice(-8),
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setMessages((prev) => [
          ...prev,
          {
            role: 'model',
            text: data.error || 'Hiện chưa thể kết nối trợ lý AI. Vui lòng thử lại sau.',
          },
        ]);
      } else {
        setMessages((prev) => [...prev, { role: 'model', text: data.reply }]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: 'model', text: 'Lỗi kết nối mạng tới máy chủ Thư viện mở NTT.' },
      ]);
    } finally {
      setLoading(false);
      scrollToBottom();
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendQuestion(input);
  };

  return (
    <>
      {/* Floating Stork Mascot Button */}
      <motion.button
        type="button"
        whileHover={{ y: -4, scale: 1.03 }}
        whileTap={{ scale: 0.93 }}
        transition={{ type: 'spring', stiffness: 380, damping: 24 }}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Đóng trợ lý AI Cò NTT' : 'Mở trợ lý AI Cò NTT'}
        className="fixed right-4 bottom-4 z-40 flex items-center gap-2 bg-transparent p-0 sm:right-6 sm:bottom-5"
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
          className="h-[74px] w-[66px] drop-shadow-md sm:h-[86px] sm:w-[78px]"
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

      {/* Animated Spring Chat Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="fixed right-3 bottom-24 z-50 flex h-[500px] max-h-[74vh] w-[min(390px,calc(100vw-24px))] flex-col overflow-hidden rounded-3xl border border-[#172d35]/20 bg-[#fbf9f5] shadow-2xl sm:right-6 sm:bottom-28"
            role="dialog"
            aria-label="Trợ lý AI Cò NTT"
          >
          <div className="flex items-center justify-between bg-[#142b36] px-4 py-3 text-white">
            <div>
              <div className="text-sm font-semibold">Cò NTT · Trợ lý Học thuật</div>
              <div className="text-[11px] text-[#c3cec8]">Hỗ trợ tra cứu &amp; gợi mở Đọc phản biện</div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setMessages(INITIAL_MESSAGES)}
                aria-label="Làm mới cuộc trò chuyện"
                className="grid h-8 w-8 place-items-center text-white/85 hover:bg-white/10"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Đóng khung chat"
                className="grid h-8 w-8 place-items-center text-white/85 hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div ref={bodyRef} className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
            {messages.map((msg, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 360, damping: 26 }}
                className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-line ${
                  msg.role === 'user'
                    ? 'self-end bg-[#142b36] text-white'
                    : 'self-start border border-[#172d35]/10 bg-[#efeae0] text-[#172d35]'
                }`}
              >
                {msg.text}
              </motion.div>
            ))}

            {loading && (
              <div className="self-start border border-[#172d35]/10 bg-[#efeae0] px-3.5 py-2 text-xs italic text-[#5c7068]">
                Cò NTT đang suy nghĩ...
              </div>
            )}

            <div className="mt-1 flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendQuestion(q)}
                  className="rounded-full border border-[#172d35]/15 bg-white px-3 py-1 text-[11px] text-[#172d35] hover:border-[#b78c50]"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-[#172d35]/12 p-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Đặt câu hỏi về văn hóa Huế, sách..."
              className="min-w-0 flex-1 rounded-full border border-[#172d35]/20 bg-white px-4 py-2 text-xs text-[#172d35]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Gửi câu hỏi"
              className="inline-flex items-center gap-1 rounded-full bg-[#b78c50] px-4 py-2 text-xs font-semibold text-[#142b36] hover:bg-[#caa166] disabled:opacity-50"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </motion.div>
      )}
      </AnimatePresence>
    </>
  );
}
