import { useState, type FormEvent } from 'react';
import { Sparkles, Send, CheckCircle2, BookOpen } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { motion, AnimatePresence } from 'motion/react';
import { CRITICAL_STEPS, HERITAGE_ITEMS } from '../data/heritageData';
import { FIGMA_GENTLE, FIGMA_QUICK, FIGMA_VIEWPORT } from '../utils/figmaMotion';

export interface WorksheetRecord {
  id: string;
  studentName: string;
  className: string;
  bookId: string;
  bookTitle: string;
  step1Essence: string;
  step2Multidimensional: string;
  step3Practice: string;
  aiFeedback?: {
    logicScore: number;
    multiPerspectiveScore: number;
    solutionScore: number;
    summary: string;
    socraticQuestion: string;
  };
  createdAt: string;
}

interface TramNgamStudioProps {
  selectedBookId: string;
  onSelectBookId: (id: string) => void;
  worksheets: WorksheetRecord[];
  onWorksheetSaved: () => void;
  onNotify: (msg: string) => void;
}

function NotchedCorner({
  position,
  outerColor,
}: {
  position: 'tl' | 'tr' | 'bl' | 'br';
  outerColor: string;
}) {
  const posClass =
    position === 'tl'
      ? '-top-[1.5px] -left-[1.5px]'
      : position === 'tr'
        ? '-top-[1.5px] -right-[1.5px] rotate-90'
        : position === 'br'
          ? '-bottom-[1.5px] -right-[1.5px] rotate-180'
          : '-bottom-[1.5px] -left-[1.5px] -rotate-90';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`pointer-events-none absolute z-10 h-6 w-6 ${posClass}`}
    >
      {/* Mask outer corner above the concave quarter circle */}
      <path d="M0 0 H24 A24 24 0 0 1 0 24 Z" fill={outerColor} />
      {/* Concave hairline arc matching inner #273E63 border */}
      <path
        d="M23.5 0.5 A23 23 0 0 1 0.5 23.5"
        fill="none"
        stroke="#273E63"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function TramNgamStudio({
  selectedBookId,
  onSelectBookId,
  worksheets,
  onWorksheetSaved,
  onNotify,
}: TramNgamStudioProps) {
  const activeItem = HERITAGE_ITEMS.find((b) => b.id === selectedBookId) ?? HERITAGE_ITEMS[0];

  const [studentName, setStudentName] = useState('');
  const [className, setClassName] = useState('');
  const [step1Essence, setStep1Essence] = useState('');
  const [step2Multidimensional, setStep2Multidimensional] = useState('');
  const [step3Practice, setStep3Practice] = useState('');

  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiFeedback, setAiFeedback] = useState<WorksheetRecord['aiFeedback'] | null>(null);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');

  const handleEvaluateWithAI = async () => {
    setAiError('');
    if (!step1Essence.trim() || !step2Multidimensional.trim() || !step3Practice.trim()) {
      setAiError('Vui lòng điền nội dung cả 3 bước trước khi nhờ AI gợi mở theo Rubric.');
      return;
    }

    setAiLoading(true);
    try {
      const resp = await fetch('/api/critical-reading/evaluate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookTitle: activeItem.bookTitle,
          step1Essence,
          step2Multidimensional,
          step3Practice,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setAiError(data.error || 'Chưa thể kết nối AI đánh giá.');
        return;
      }
      setAiFeedback(data.evaluation);
      onNotify('Đã nhận phân tích gợi mở theo Rubric 3 tiêu chí!');
    } catch {
      setAiError('Lỗi mạng khi gửi yêu cầu đánh giá tới máy chủ.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleSubmitWorksheet = async (e: FormEvent) => {
    e.preventDefault();
    setSaveError('');
    if (
      !studentName.trim() ||
      !className.trim() ||
      !step1Essence.trim() ||
      !step2Multidimensional.trim() ||
      !step3Practice.trim()
    ) {
      setSaveError('Vui lòng nhập họ tên, lớp và hoàn thành đủ 3 bước Đọc phản biện.');
      return;
    }

    setSaving(true);
    try {
      const resp = await fetch('/api/worksheets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: studentName.trim(),
          className: className.trim(),
          bookId: activeItem.id,
          bookTitle: activeItem.bookTitle,
          step1Essence,
          step2Multidimensional,
          step3Practice,
          aiFeedback: aiFeedback ?? undefined,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setSaveError(data.error || 'Không thể lưu phiếu đọc phản biện.');
        return;
      }
      setStep1Essence('');
      setStep2Multidimensional('');
      setStep3Practice('');
      setAiFeedback(null);
      onWorksheetSaved();
      onNotify('Đã lưu Phiếu Đọc Phản Biện vào hồ sơ nghiên cứu!');
    } catch {
      setSaveError('Lỗi kết nối khi lưu phiếu.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <section
      id="tram-ngam"
      className="border-y border-[#d6b172]/35 bg-[#fdf8ed] py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-5 lg:px-7">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={FIGMA_VIEWPORT}
          transition={FIGMA_GENTLE}
          className="flex flex-col justify-between gap-4 border-b border-[#8C1D14]/15 pb-6 md:flex-row md:items-end"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#F9ECE9] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8C1D14]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8C1D14]" />
              Trạm 2 – Trạm Ngẫm | Đọc sâu – Hiểu đúng
            </span>
            <h2 className="mt-2.5 font-serif text-3xl font-semibold tracking-tight text-[#142b36] sm:text-4xl text-balance">
              Chắt lọc tinh hoa – Lăng kính đa chiều – Kết nối thực tiễn.
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#4f5d59]">
            Không chỉ đọc để biết, mà đọc để hiểu, suy ngẫm và hình thành góc nhìn của riêng mình —
            chủ động chọn lọc tư liệu, đối chiếu bằng chứng và kết nối với Huế hôm nay.
          </p>
        </motion.div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          {/* Left: 3-Step Pedagogical Scaffold & Interdisciplinary Context */}
          <div className="space-y-6">
            <div>
              {(activeItem.criticalStepOverrides ?? CRITICAL_STEPS.map((s) => ({
                number: s.number,
                title: s.title,
                subtitle: s.theoryTag,
                bullets: [s.description],
                productLabel: s.guidingPrompt,
                worksheetTitle: s.title,
                prompts: [] as string[],
              }))).map((step, idx) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={FIGMA_VIEWPORT}
                  transition={{ ...FIGMA_GENTLE, delay: idx * 0.08 }}
                  className="grid grid-cols-[52px_1fr] gap-4 border-b border-[#172d35]/12 py-5 first:pt-0"
                >
                  <div className="font-serif text-3xl font-semibold text-[#b78c50] tabular-nums">
                    {step.number}
                  </div>
                  <div>
                    <div className="text-[11px] font-medium text-[#5c7068]">
                      {step.subtitle}
                    </div>
                    <h3 className="mt-0.5 font-serif text-xl font-semibold text-[#142b36]">
                      Bước {Number(step.number)} · {step.title}
                    </h3>
                    <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[#4f5d59]">
                      {step.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#8C1D14]" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2.5 bg-[#efeae0] px-3.5 py-2.5 text-xs italic text-[#384845]">
                      {step.productLabel}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Context Matrix for Currently Selected Heritage Book */}
            <div className="rounded-3xl border border-[#172d35]/15 bg-[#f7f4ee] p-6 overflow-hidden">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#9c5947]">
                <BookOpen className="h-3.5 w-3.5" />
                Gợi ý lăng kính liên môn cho tài liệu đang chọn
              </div>
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={FIGMA_QUICK}
                >
                  <h4 className="mt-1.5 font-serif text-lg font-semibold text-[#142b36]">
                    {activeItem.bookTitle}
                  </h4>
                  <dl className="mt-3 space-y-2.5 text-xs">
                    <div>
                      <dt className="font-semibold text-[#142b36]">Góc nhìn Lịch sử:</dt>
                      <dd className="mt-0.5 text-[#4f5d59]">{activeItem.interdisciplinaryLens.history}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#142b36]">Góc nhìn Kinh tế &amp; Pháp luật:</dt>
                      <dd className="mt-0.5 text-[#4f5d59]">{activeItem.interdisciplinaryLens.econLaw}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[#142b36]">Liên hệ Đời sống Đương đại:</dt>
                      <dd className="mt-0.5 text-[#4f5d59]">{activeItem.interdisciplinaryLens.contemporary}</dd>
                    </div>
                  </dl>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right: Heritage Poster-Styled Phiếu Đọc Phản Biện (matching image_62677def.png) */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.985 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={FIGMA_VIEWPORT}
            transition={FIGMA_GENTLE}
          >
            <div className="relative overflow-hidden rounded-[6px] bg-[#F7F1E5] p-4 shadow-[0_24px_60px_rgba(39,62,99,0.16)] sm:p-5">
              {/* Outer Asymmetrical Deep Indigo Corner L-Bands (#273E63) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-5 w-[36%] bg-[#273E63] sm:h-6"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 h-[50%] w-4 bg-[#273E63] sm:w-5"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 bottom-0 h-5 w-[34%] bg-[#273E63] sm:h-6"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 bottom-0 h-[44%] w-4 bg-[#273E63] sm:w-5"
              />

              {/* Inner Concave-Notched Navy Hairline Frame */}
              <div className="relative border-[1.5px] border-[#273E63] bg-[#F7F1E5] px-5 pt-6 pb-4 sm:px-7 sm:pt-7">
                <NotchedCorner position="tl" outerColor="#273E63" />
                <NotchedCorner position="tr" outerColor="#F7F1E5" />
                <NotchedCorner position="bl" outerColor="#F7F1E5" />
                <NotchedCorner position="br" outerColor="#273E63" />

                {/* Poster Header: Tall Carved Display Title + Red Rectangular Seal Stamp */}
                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div>
                    <div
                      className="text-base font-bold uppercase tracking-[0.06em] text-[#273E63] sm:text-lg"
                      style={{ fontFamily: '"Grenze", "Playfair Display", serif' }}
                    >
                      TRẠM 2 · TRẠM NGẪM | {activeItem.shortName.toUpperCase()}
                    </div>
                    <h3
                      className="mt-0.5 text-[38px] font-extrabold uppercase leading-[0.94] tracking-[0.01em] text-[#273E63] sm:text-[48px]"
                      style={{ fontFamily: '"Grenze", "Playfair Display", serif' }}
                    >
                      PHIẾU ĐỌC
                      <br />
                      PHẢN BIỆN
                    </h3>
                  </div>

                  {/* Hand-carved Crimson Woodblock Seal (Ấn triện Thư viện Mở NTT) */}
                  <div
                    aria-hidden="true"
                    className="mt-1 shrink-0 rounded-[3px] border-[2.5px] border-[#BC2C29] p-[3px] shadow-xs"
                  >
                    <div className="flex h-[64px] w-[46px] flex-col items-center justify-center rounded-[2px] bg-[#BC2C29] px-1 text-center font-serif text-[10px] font-extrabold leading-tight tracking-wider text-[#F7F1E5]">
                      <span>THƯ</span>
                      <span>VIỆN</span>
                      <span className="mt-0.5 border-t border-[#F7F1E5]/45 pt-0.5 text-[9px]">
                        NTT
                      </span>
                    </div>
                  </div>
                </div>

                {/* Editorial Subtitle with Crimson Highlight */}
                <p className="relative z-10 mt-3 text-[13px] font-medium italic text-[#273E63] sm:text-sm">
                  {activeItem.worksheetSubtitle ??
                    'Đọc bằng sự tò mò – Suy nghĩ bằng góc nhìn riêng – Kết nối bằng hiểu biết'}{' '}
                  <span className="font-bold not-italic text-[#BC2C29]">· {activeItem.shortName}</span>
                </p>

                {/* Thin Navy Rule + Schedule / Book Metadata Strip */}
                <div className="relative z-10 mt-3 border-t border-[#273E63]/75 pt-3">
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                    <div
                      className="text-xl font-bold tracking-wide text-[#273E63] sm:text-2xl tabular-nums"
                      style={{ fontFamily: '"Grenze", "Playfair Display", serif' }}
                    >
                      {activeItem.libCode}
                    </div>
                    <ul className="space-y-0.5 text-xs text-[#273E63]">
                      <li className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#BC2C29]" />
                        <span>Khung 3 bước: Tinh hoa · Đa chiều · Thực tiễn</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#BC2C29]" />
                        <span>{activeItem.shortName} · THPT Nguyễn Trường Tộ</span>
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Interactive Critical Reading Form */}
                <form onSubmit={handleSubmitWorksheet} className="relative z-10 mt-5 space-y-3.5">
                  <div>
                    <label htmlFor="ws-book" className="block text-xs font-bold text-[#273E63]">
                      Tài liệu / Di sản đang phản biện
                    </label>
                    <select
                      id="ws-book"
                      value={activeItem.id}
                      onChange={(e) => onSelectBookId(e.target.value)}
                      className="mt-1 w-full rounded-md border border-[#273E63]/30 bg-[#FCF9F2] px-3 py-2 text-xs font-medium text-[#273E63] outline-none transition-colors focus:border-[#273E63]"
                    >
                      {HERITAGE_ITEMS.map((b) => (
                        <option key={b.id} value={b.id}>
                          [{b.libCode}] {b.bookTitle} — {b.shortName}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="ws-name" className="block text-xs font-bold text-[#273E63]">
                        Họ và tên học sinh
                      </label>
                      <input
                        id="ws-name"
                        type="text"
                        value={studentName}
                        onChange={(e) => setStudentName(e.target.value)}
                        placeholder="VD: Đặng Nguyễn Quỳnh Như"
                        className="mt-1 w-full rounded-md border border-[#273E63]/30 bg-[#FCF9F2] px-3 py-2 text-xs text-[#273E63] placeholder:text-[#273E63]/45 outline-none transition-colors focus:border-[#273E63]"
                      />
                    </div>
                    <div>
                      <label htmlFor="ws-class" className="block text-xs font-bold text-[#273E63]">
                        Lớp
                      </label>
                      <input
                        id="ws-class"
                        type="text"
                        value={className}
                        onChange={(e) => setClassName(e.target.value)}
                        placeholder="VD: 10A4"
                        className="mt-1 w-full rounded-md border border-[#273E63]/30 bg-[#FCF9F2] px-3 py-2 text-xs text-[#273E63] placeholder:text-[#273E63]/45 outline-none transition-colors focus:border-[#273E63]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="ws-step1" className="block text-xs font-bold text-[#273E63]">
                      <span className="text-[#BC2C29]">01 ·</span>{' '}
                      {activeItem.criticalStepOverrides?.[0]?.worksheetTitle ??
                        'Chắt lọc tinh hoa – Những điều tôi khám phá'}
                    </label>
                    {activeItem.criticalStepOverrides?.[0]?.prompts && (
                      <ul className="mt-1 mb-1.5 space-y-0.5 text-[11px] text-[#4f5d59]">
                        {activeItem.criticalStepOverrides[0].prompts.map((p) => (
                          <li key={p}>• {p}</li>
                        ))}
                      </ul>
                    )}
                    <textarea
                      id="ws-step1"
                      rows={3}
                      value={step1Essence}
                      onChange={(e) => setStep1Essence(e.target.value)}
                      placeholder={
                        activeItem.id === 'huedepnhutranh'
                          ? 'Chi tiết, tư liệu hoặc hình ảnh Huế xưa ấn tượng nhất, điều học được và dữ kiện muốn lưu lại...'
                          : 'Ghi lại chi tiết, tư liệu hoặc dẫn chứng ấn tượng nhất từ trang sách...'
                      }
                      className="mt-1 w-full rounded-md border border-[#273E63]/30 bg-[#FCF9F2] p-2.5 text-xs leading-relaxed text-[#273E63] placeholder:text-[#273E63]/45 outline-none transition-colors focus:border-[#273E63]"
                    />
                  </div>

                  <div>
                    <label htmlFor="ws-step2" className="block text-xs font-bold text-[#273E63]">
                      <span className="text-[#BC2C29]">02 ·</span>{' '}
                      {activeItem.criticalStepOverrides?.[1]?.worksheetTitle ??
                        'Lăng kính đa chiều – Những điều tôi suy ngẫm'}
                    </label>
                    {activeItem.criticalStepOverrides?.[1]?.prompts && (
                      <ul className="mt-1 mb-1.5 space-y-0.5 text-[11px] text-[#4f5d59]">
                        {activeItem.criticalStepOverrides[1].prompts.map((p) => (
                          <li key={p}>• {p}</li>
                        ))}
                      </ul>
                    )}
                    <textarea
                      id="ws-step2"
                      rows={3}
                      value={step2Multidimensional}
                      onChange={(e) => setStep2Multidimensional(e.target.value)}
                      placeholder={
                        activeItem.id === 'huedepnhutranh'
                          ? 'Điều khiến em tò mò, nguồn tư liệu khác để đối chiếu và các góc nhìn khác về Huế xưa...'
                          : 'Đặt câu hỏi gợi mở, đối chiếu chứng cứ và nhìn nhận vấn đề từ nhiều góc độ khác nhau...'
                      }
                      className="mt-1 w-full rounded-md border border-[#273E63]/30 bg-[#FCF9F2] p-2.5 text-xs leading-relaxed text-[#273E63] placeholder:text-[#273E63]/45 outline-none transition-colors focus:border-[#273E63]"
                    />
                  </div>

                  <div>
                    <label htmlFor="ws-step3" className="block text-xs font-bold text-[#273E63]">
                      <span className="text-[#BC2C29]">03 ·</span>{' '}
                      {activeItem.criticalStepOverrides?.[2]?.worksheetTitle ??
                        'Kết nối thực tiễn – Những điều tôi nhận ra'}
                    </label>
                    {activeItem.criticalStepOverrides?.[2]?.prompts && (
                      <ul className="mt-1 mb-1.5 space-y-0.5 text-[11px] text-[#4f5d59]">
                        {activeItem.criticalStepOverrides[2].prompts.map((p) => (
                          <li key={p}>• {p}</li>
                        ))}
                      </ul>
                    )}
                    <textarea
                      id="ws-step3"
                      rows={3}
                      value={step3Practice}
                      onChange={(e) => setStep3Practice(e.target.value)}
                      placeholder={
                        activeItem.id === 'huedepnhutranh'
                          ? 'Nội dung sách liên hệ với Huế hôm nay thế nào, giá trị nào cần gìn giữ và em có thể làm gì để lan tỏa?'
                          : 'Từ điều đã đọc, em nhận ra giá trị nào cần gìn giữ và đề xuất cách lan tỏa tới bạn bè?'
                      }
                      className="mt-1 w-full rounded-md border border-[#273E63]/30 bg-[#FCF9F2] p-2.5 text-xs leading-relaxed text-[#273E63] placeholder:text-[#273E63]/45 outline-none transition-colors focus:border-[#273E63]"
                    />
                  </div>

                  {aiError && (
                    <div
                      className="rounded-md border border-[#BC2C29]/45 bg-[#FDF2F0] p-3 text-xs text-[#BC2C29]"
                      role="alert"
                    >
                      {aiError}
                    </div>
                  )}

                  <AnimatePresence>
                    {aiFeedback && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.98 }}
                        transition={FIGMA_QUICK}
                        className="rounded-lg border border-[#273E63]/30 bg-[#FCF9F2] p-3.5 text-xs"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 font-bold text-[#273E63]">
                          <span className="inline-flex items-center gap-1.5">
                            <CheckCircle2 className="h-4 w-4 text-[#2e6f5e]" />
                            Phản hồi gợi mở theo Rubric 3 tiêu chí
                          </span>
                          <span className="font-mono text-[11px] text-[#BC2C29] tabular-nums">
                            Logic {aiFeedback.logicScore}/5 · Đa chiều {aiFeedback.multiPerspectiveScore}/5 · Giải pháp {aiFeedback.solutionScore}/5
                          </span>
                        </div>
                        <p className="mt-2 leading-relaxed text-[#273E63]/90">{aiFeedback.summary}</p>
                        <p className="mt-2 rounded-md border-l-2 border-[#BC2C29] bg-[#F2EADD] p-2.5 text-[#273E63]">
                          <strong>Câu hỏi gợi mở tiếp: </strong>
                          {aiFeedback.socraticQuestion}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {saveError && (
                    <p className="text-xs font-semibold text-[#BC2C29]" role="alert">
                      {saveError}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-2.5 pt-1">
                    <motion.button
                      type="button"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.96 }}
                      transition={FIGMA_QUICK}
                      onClick={handleEvaluateWithAI}
                      disabled={aiLoading}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#273E63] bg-[#EFE8DA] px-4 py-2.5 text-xs font-bold text-[#273E63] transition-colors hover:bg-[#E4DAC7] disabled:opacity-60"
                    >
                      <Sparkles className="h-3.5 w-3.5 text-[#BC2C29]" />
                      {aiLoading ? 'AI đang phân tích...' : 'Chấm gợi mở bằng AI'}
                    </motion.button>
                    <motion.button
                      type="submit"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.96 }}
                      transition={FIGMA_QUICK}
                      disabled={saving}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#273E63] px-4 py-2.5 text-xs font-bold text-[#F7F1E5] shadow-xs transition-colors hover:bg-[#1D304E] disabled:opacity-60"
                    >
                      <Send className="h-3.5 w-3.5" />
                      {saving ? 'Đang lưu phiếu...' : 'Nộp Phiếu Đọc Phản Biện'}
                    </motion.button>
                  </div>

                  {activeItem.worksheetFooter && (
                    <p className="pt-1 text-center text-[11px] font-medium italic text-[#273E63]/85">
                      {activeItem.worksheetFooter}
                    </p>
                  )}
                </form>

                {/* Bottom Heritage Footer matching demo: Hue Pavilion Cutout (Left) + QR THAM GIA NGAY (Right) */}
                <div className="relative z-20 mt-5 flex items-end justify-between gap-4 pt-2">
                  {/* Huế Imperial Pavilion Architecture rising from bottom-left */}
                  <div className="-mb-4 -ml-5 w-[56%] max-w-[270px] sm:-ml-7 sm:w-[58%]">
                    <img
                      src="/assets/hue-pavilion-cutout.png"
                      alt="Kiến trúc mái ngói hoàng cung Huế"
                      referrerPolicy="no-referrer"
                      className="block h-auto w-full select-none object-contain object-bottom"
                    />
                  </div>

                  {/* Right QR Badge ("THAM GIA NGAY") */}
                  <div className="flex shrink-0 flex-col items-center pb-1 text-center">
                    <span className="text-[11px] font-extrabold uppercase tracking-[0.12em] text-[#BC2C29]">
                      THAM GIA NGAY
                    </span>
                    <div className="mt-1.5 rounded-[4px] border border-[#273E63]/20 bg-[#FCF9F2] p-1.5">
                      <QRCodeSVG
                        value={`https://thuvienntt.hue.edu.vn/tram-ngam/${activeItem.libCode}`}
                        size={74}
                        fgColor="#273E63"
                        bgColor="#FCF9F2"
                        level="M"
                      />
                    </div>
                    <span className="mt-1 font-mono text-[9.5px] font-semibold text-[#273E63]/80">
                      {activeItem.libCode}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Peer Critical Reading Feed kept cleanly below the poster card */}
            {worksheets.length > 0 && (
              <div className="mt-4 rounded-2xl border border-[#273E63]/20 bg-[#FBF7EE] p-4">
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#273E63]">
                  Phiếu phản biện gần đây ({worksheets.length})
                </div>
                <div className="mt-2.5 max-h-48 space-y-2 overflow-y-auto pr-1">
                  {worksheets.slice(0, 3).map((ws) => (
                    <div
                      key={ws.id}
                      className="rounded-lg border border-[#273E63]/12 bg-white/80 p-3 text-xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <strong className="text-[#273E63]">
                          {ws.studentName} · {ws.className}
                        </strong>
                        <span className="max-w-[200px] truncate text-[11px] font-medium text-[#BC2C29]">
                          {ws.bookTitle}
                        </span>
                      </div>
                      <p className="mt-1.5 line-clamp-2 text-[#3a4b5c]">
                        {ws.step2Multidimensional}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
