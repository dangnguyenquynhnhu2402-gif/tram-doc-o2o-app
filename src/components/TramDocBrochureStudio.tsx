import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { QRCodeSVG } from 'qrcode.react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Printer,
  Download,
  ExternalLink,
  BookOpen,
  Scissors,
  Layers,
  Eye,
  Sparkles,
  Check,
  MapPin,
} from 'lucide-react';
import { FIGMA_GENTLE, FIGMA_QUICK, FIGMA_VIEWPORT } from '../utils/figmaMotion';

export interface CanvaBrochureSource {
  id: string;
  label: string;
  title: string;
  shortUrl: string;
  embedUrl: string;
  role: string;
}

export const CANVA_BROCHURES: CanvaBrochureSource[] = [
  {
    id: 'canva-01',
    label: 'Canva Bản 01',
    title: 'Brochure Trạm Đọc O2O · Bản thiết kế 01',
    shortUrl: 'https://canva.link/jsom1pet2781pxx',
    embedUrl:
      'https://www.canva.com/design/DAHdbp0TSOM/izgdchAiFLEn8iwLagGUkQ/view?embed',
    role: 'Mẫu brochure gập 3 giới thiệu Trạm Đọc & hành trình sách Huế (Bản 01)',
  },
  {
    id: 'canva-02',
    label: 'Canva Bản 02',
    title: 'Brochure Trạm Đọc O2O · Bản thiết kế 02',
    shortUrl: 'https://canva.link/cvkngv074s2tohu',
    embedUrl:
      'https://www.canva.com/design/DAHdV7K-rTg/DIU4VZW7IRD2UK267UxDyA/view?embed',
    role: 'Mẫu brochure gập 3 mở rộng nội dung & thẻ trải nghiệm đọc sách (Bản 02)',
  },
];

interface OriginalBrochureEdition {
  id: string;
  bookId: string;
  label: string;
  title: string;
  page1Caption: string;
  page2Caption: string;
  downloadPrefix: string;
  page1Full: string;
  page2Full: string;
  page1Cols: [string, string, string];
  page2Cols: [string, string, string];
}

const BROCHURE_EDITIONS: OriginalBrochureEdition[] = [
  {
    id: 'dangvanhoa',
    bookId: 'dangvanhoa',
    label: 'Lễ Trai Đặng Văn Hòa',
    title: 'Lễ Trai Đặng Văn Hòa – Cuộc đời và sự nghiệp',
    page1Caption: 'Mặt 1 / 2 · Đọc để đối thoại cùng lịch sử · Thông tin ấn phẩm · Lễ Trai Đặng Văn Hòa',
    page2Caption: 'Mặt 2 / 2 · Dấu ấn một công trình khoa học · Nguyên lão tứ triều xứ Huế · Thư viện NTT',
    downloadPrefix: 'brochure-dang-van-hoa',
    page1Full: '/assets/brochure/dangvanhoa_page1.png',
    page2Full: '/assets/brochure/dangvanhoa_page2.png',
    page1Cols: [
      '/assets/brochure/dangvanhoa_p1_c1.png',
      '/assets/brochure/dangvanhoa_p1_c2.png',
      '/assets/brochure/dangvanhoa_p1_c3.png',
    ],
    page2Cols: [
      '/assets/brochure/dangvanhoa_p2_c1.png',
      '/assets/brochure/dangvanhoa_p2_c2.png',
      '/assets/brochure/dangvanhoa_p2_c3.png',
    ],
  },
  {
    id: 'loicachaungoc',
    bookId: 'loicachaungoc',
    label: 'Lời Ca Ngọc Châu',
    title: 'Lời Ca Ngọc Châu – 102 bản bài ca Huế',
    page1Caption: 'Mặt 1 / 2 · Dấu ấn tác giả · Những chủ đề nổi bật · Lời Ca Ngọc Châu',
    page2Caption: 'Mặt 2 / 2 · Giá trị Lời Ca Huế · Những giá trị đạo lý',
    downloadPrefix: 'brochure-loi-ca-ngoc-chau',
    page1Full: '/assets/brochure/loicangocchau_page1.png',
    page2Full: '/assets/brochure/loicangocchau_page2.png',
    page1Cols: [
      '/assets/brochure/loicangocchau_p1_c1.png',
      '/assets/brochure/loicangocchau_p1_c2.png',
      '/assets/brochure/loicangocchau_p1_c3.png',
    ],
    page2Cols: [
      '/assets/brochure/loicangocchau_p2_c1.png',
      '/assets/brochure/loicangocchau_p2_c2.png',
      '/assets/brochure/loicangocchau_p2_c3.png',
    ],
  },
];

type StudioViewMode = 'fold-3d' | 'both-sides' | 'outside' | 'inside' | 'canva';
type FoldStage = 'open' | 'half' | 'closed';

interface TramDocBrochureStudioProps {
  selectedBookId: string;
  onSelectBookId: (id: string) => void;
  onNotify: (msg: string) => void;
  isPrintActive?: boolean;
  onRequestPrint?: () => void;
}

function escapeHtml(raw: string): string {
  return raw
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildPrintableHtml(origin: string, edition: OriginalBrochureEdition): string {
  const p1 = `${origin}${edition.page1Full}`;
  const p2 = `${origin}${edition.page2Full}`;
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Brochure gập 3 · ${escapeHtml(edition.title)} — Thư viện mở NTT</title>
<style>
  @page { size: A4 landscape; margin: 5mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 14px;
    background: #14171c;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .toolbar {
    max-width: 1086px;
    margin: 0 auto 14px;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 10px;
    padding: 12px 16px;
    border-radius: 12px;
    background: #1f242c;
    color: #f8fafc;
    font-size: 13px;
  }
  .toolbar button {
    border: 0;
    border-radius: 999px;
    padding: 9px 18px;
    font-weight: 700;
    cursor: pointer;
    background: #d5b77f;
    color: #142b36;
  }
  .page {
    max-width: 1086px;
    margin: 0 auto 18px;
    background: #ffffff;
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.35);
    overflow: hidden;
  }
  .page img {
    display: block;
    width: 100%;
    height: auto;
  }
  @media print {
    body { padding: 0; background: #ffffff; }
    .toolbar { display: none; }
    .page {
      max-width: none;
      margin: 0;
      box-shadow: none;
      page-break-after: always;
      break-after: page;
    }
    .page:last-child { page-break-after: auto; break-after: auto; }
    .page img {
      width: 100%;
      max-height: 196mm;
      object-fit: contain;
    }
  }
</style>
</head>
<body>
  <div class="toolbar">
    <div><strong>Brochure gập 3 · ${escapeHtml(edition.title)}</strong> (In A4 ngang lật cạnh ngắn)</div>
    <button onclick="window.print()">In / Xuất PDF (A4 ngang 2 mặt)</button>
  </div>
  <section class="page"><img src="${escapeHtml(p1)}" alt="${escapeHtml(edition.page1Caption)}" /></section>
  <section class="page"><img src="${escapeHtml(p2)}" alt="${escapeHtml(edition.page2Caption)}" /></section>
</body>
</html>`;
}

export function TramDocBrochureStudio({
  selectedBookId,
  onSelectBookId,
  onNotify,
  isPrintActive = true,
  onRequestPrint,
}: TramDocBrochureStudioProps) {
  const [activeEditionId, setActiveEditionId] = useState<string>(BROCHURE_EDITIONS[0].id);
  const [viewMode, setViewMode] = useState<StudioViewMode>('fold-3d');
  const [foldStage, setFoldStage] = useState<FoldStage>('open');
  const [foldSide, setFoldSide] = useState<'outside' | 'inside'>('outside');
  const [showFoldGuides, setShowFoldGuides] = useState<boolean>(false);
  const [activeCanvaIdx, setActiveCanvaIdx] = useState<number>(0);
  const [copiedCanvaId, setCopiedCanvaId] = useState<string>('');

  // Auto-select matching brochure edition when user picks Đặng Văn Hòa or Lời Ca Châu Ngọc from Spotlight
  useEffect(() => {
    const match = BROCHURE_EDITIONS.find((ed) => ed.bookId === selectedBookId);
    if (match) {
      setActiveEditionId(match.id);
    }
  }, [selectedBookId]);

  const edition = useMemo(
    () => BROCHURE_EDITIONS.find((e) => e.id === activeEditionId) ?? BROCHURE_EDITIONS[0],
    [activeEditionId]
  );

  const activeCanva = CANVA_BROCHURES[activeCanvaIdx] ?? CANVA_BROCHURES[0];

  const leftWingAngle = useMemo(() => {
    if (foldStage === 'open') return 0;
    if (foldStage === 'half') return 42;
    return 148;
  }, [foldStage]);

  const rightWingAngle = useMemo(() => {
    if (foldStage === 'open') return 0;
    if (foldStage === 'half') return -44;
    return -155;
  }, [foldStage]);

  const handlePrintBrochure = () => {
    onRequestPrint?.();
    onNotify('Đang mở chế độ in A4 ngang 2 mặt (chọn "Lưu dưới dạng PDF" hoặc in lật cạnh ngắn).');
    window.setTimeout(() => {
      window.print();
    }, 120);
  };

  const handleDownloadHtml = () => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const html = buildPrintableHtml(origin, edition);
    const filename = `${edition.downloadPrefix}.html`;
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onNotify(`Đã tải tệp ${filename} để in hoặc chia sẻ!`);
  };

  const handleCopyCanvaLink = async (src: CanvaBrochureSource) => {
    try {
      await navigator.clipboard.writeText(src.shortUrl);
      setCopiedCanvaId(src.id);
      onNotify(`Đã sao chép liên kết ${src.label}: ${src.shortUrl}`);
      window.setTimeout(() => setCopiedCanvaId(''), 2000);
    } catch {
      onNotify(`Liên kết ${src.label}: ${src.shortUrl}`);
    }
  };

  const foldCols = foldSide === 'outside' ? edition.page1Cols : edition.page2Cols;
  const foldSideLabel = foldSide === 'outside' ? 'Mặt 1/2' : 'Mặt 2/2';

  const foldablePanels = (
    <div
      className="mx-auto grid max-w-[1086px] grid-cols-3 gap-0 overflow-hidden rounded-xl border border-[#172d35]/15 bg-white shadow-sm"
      style={{ perspective: '1800px' }}
    >
      <motion.div
        animate={
          viewMode === 'fold-3d'
            ? { rotateY: leftWingAngle, transformOrigin: 'right center' }
            : { rotateY: 0 }
        }
        transition={FIGMA_GENTLE}
        className={showFoldGuides ? 'border-r-[1.5px] border-dashed border-[#8d5228]/75' : ''}
      >
        <img
          src={foldCols[0]}
          alt={`${edition.title} - ${foldSideLabel} Cột 1`}
          className="block h-auto w-full select-none"
        />
      </motion.div>

      <div className={showFoldGuides ? 'border-r-[1.5px] border-dashed border-[#8d5228]/75' : ''}>
        <img
          src={foldCols[1]}
          alt={`${edition.title} - ${foldSideLabel} Cột 2`}
          className="block h-auto w-full select-none"
        />
      </div>

      <motion.div
        animate={
          viewMode === 'fold-3d'
            ? { rotateY: rightWingAngle, transformOrigin: 'left center' }
            : { rotateY: 0 }
        }
        transition={FIGMA_GENTLE}
      >
        <img
          src={foldCols[2]}
          alt={`${edition.title} - ${foldSideLabel} Cột 3`}
          className="block h-auto w-full select-none"
        />
      </motion.div>
    </div>
  );

  // Print portal emits crisp 2-page A4 landscape sheets strictly matching the original artwork
  const printPortal =
    isPrintActive && typeof document !== 'undefined'
      ? createPortal(
          <div id="ntt-brochure-print-root" className="hidden print:block">
            <section className="print-break-after flex items-center justify-center bg-white">
              <img
                src={edition.page1Full}
                alt={edition.page1Caption}
                className="max-h-[192mm] w-full object-contain"
              />
            </section>
            <section className="flex items-center justify-center bg-white">
              <img
                src={edition.page2Full}
                alt={edition.page2Caption}
                className="max-h-[192mm] w-full object-contain"
              />
            </section>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <motion.div
        id="tram-doc-brochure"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={FIGMA_VIEWPORT}
        transition={FIGMA_GENTLE}
        className="mt-8 rounded-3xl border border-[#b78c50]/45 bg-[#fcfaf3] p-5 shadow-xs sm:p-7"
      >
        {/* Header Bar */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#172d35]/12 pb-5 lg:flex-row lg:items-end">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#6B2D5C]">
              Brochure Gập 3 Trạm Đọc · Xuất bản &amp; In A4 2 mặt
            </div>
            <h3 className="mt-1.5 font-serif text-2xl font-semibold tracking-tight text-[#142b36] sm:text-3xl text-balance">
              {edition.title}
            </h3>
            <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#4f5d59] sm:text-sm">
              Thao tác gập thử 3D trực tiếp trên bản thiết kế gốc, xem trọn 2 mặt hoặc xuất/in bản A4 lật cạnh ngắn để sử dụng ngay.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              transition={FIGMA_QUICK}
              onClick={handlePrintBrochure}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#700000] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#520000] whitespace-nowrap"
            >
              <Printer className="h-4 w-4" />
              In / Xuất PDF Brochure gập (A4)
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              transition={FIGMA_QUICK}
              onClick={handleDownloadHtml}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#142b36] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#234554] whitespace-nowrap"
            >
              <Download className="h-4 w-4" />
              Tải bản in HTML
            </motion.button>
          </div>
        </div>

        {/* Brochure Selection + View Mode Controls */}
        <div className="mt-5 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#172d35]/10 bg-[#f4efe3] px-3.5 py-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-xs font-semibold text-[#142b36]">Chọn mẫu Brochure:</span>
              {BROCHURE_EDITIONS.map((ed) => {
                const isSelected = activeEditionId === ed.id;
                return (
                  <button
                    key={ed.id}
                    type="button"
                    onClick={() => {
                      setActiveEditionId(ed.id);
                      onSelectBookId(ed.bookId);
                    }}
                    className={`min-h-[36px] rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'bg-[#641A15] text-white'
                        : 'bg-white text-[#384845] hover:bg-[#ebe4d4]'
                    }`}
                  >
                    {ed.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {CANVA_BROCHURES.map((c, idx) => (
                <a
                  key={c.id}
                  href={c.shortUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#6B2D5C]/30 bg-white px-3 py-1 text-xs font-semibold text-[#6B2D5C] transition-colors hover:bg-[#F8EFF6] whitespace-nowrap"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>{c.label}</span>
                  <span className="sr-only">Mẫu {idx + 1}</span>
                </a>
              ))}
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Chế độ xem Brochure gập"
            className="no-scrollbar flex max-w-full items-center gap-1 self-start overflow-x-auto rounded-full bg-[#efe7d3] p-1"
          >
            {[
              { id: 'fold-3d' as const, label: 'Gập thử 3D', icon: Layers },
              { id: 'both-sides' as const, label: 'Cả 2 mặt (1/2 & 2/2)', icon: BookOpen },
              { id: 'outside' as const, label: 'Mặt 1 / 2', icon: Eye },
              { id: 'inside' as const, label: 'Mặt 2 / 2', icon: BookOpen },
              { id: 'canva' as const, label: 'Link Canva (2)', icon: Sparkles },
            ].map((tab) => {
              const active = viewMode === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setViewMode(tab.id)}
                  className={`relative inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    active ? 'text-white' : 'text-[#4a5a56] hover:text-[#142b36]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="brochure-mode-pill"
                      transition={FIGMA_QUICK}
                      className="absolute inset-0 rounded-full bg-[#142b36]"
                    />
                  )}
                  <Icon className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Stage */}
        <div className="mt-5">
          <AnimatePresence mode="wait">
            {viewMode === 'fold-3d' ? (
              <motion.div
                key={`mode-fold3d-${edition.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={FIGMA_QUICK}
                className="space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#172d35]/12 bg-white px-4 py-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 text-xs font-semibold text-[#4f5d59]">Trạng thái gập:</span>
                    {[
                      { id: 'closed' as const, label: 'Đóng gọn (Gập 3)' },
                      { id: 'half' as const, label: 'Hé mở (45°)' },
                      { id: 'open' as const, label: 'Mở phẳng (180°)' },
                    ].map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setFoldStage(st.id)}
                        className={`min-h-[36px] rounded-full px-3.5 py-1 text-xs font-semibold transition-colors ${
                          foldStage === st.id
                            ? 'bg-[#6B2D5C] text-white'
                            : 'bg-[#f1ede4] text-[#384845] hover:bg-[#e7e0d0]'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}

                    <button
                      type="button"
                      onClick={() => setShowFoldGuides((v) => !v)}
                      title="Bật/tắt đường cấn gập nét đứt"
                      aria-pressed={showFoldGuides}
                      className={`ml-1 inline-flex min-h-[36px] items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold transition-colors ${
                        showFoldGuides
                          ? 'border-[#8d5228] bg-[#8d5228] text-white'
                          : 'border-[#172d35]/18 bg-white text-[#4f5d59]'
                      }`}
                    >
                      <Scissors className="h-3.5 w-3.5" />
                      Đường cấn
                    </button>
                  </div>

                  <div className="flex items-center gap-1 rounded-full bg-[#f1ede4] p-1">
                    <button
                      type="button"
                      onClick={() => setFoldSide('outside')}
                      className={`min-h-[34px] rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                        foldSide === 'outside' ? 'bg-[#142b36] text-white' : 'text-[#4f5d59]'
                      }`}
                    >
                      Mặt 1 / 2
                    </button>
                    <button
                      type="button"
                      onClick={() => setFoldSide('inside')}
                      className={`min-h-[34px] rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                        foldSide === 'inside' ? 'bg-[#142b36] text-white' : 'text-[#4f5d59]'
                      }`}
                    >
                      Mặt 2 / 2
                    </button>
                  </div>
                </div>

                {foldablePanels}
              </motion.div>
            ) : viewMode === 'both-sides' ? (
              <motion.div
                key={`mode-both-${edition.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={FIGMA_QUICK}
                className="space-y-5"
              >
                <div className="mx-auto max-w-[1086px] overflow-hidden rounded-xl border border-[#172d35]/15 bg-white shadow-sm">
                  <div className="flex items-center justify-between border-b border-[#172d35]/10 bg-[#f6f1e4] px-4 py-2 text-xs font-semibold text-[#142b36]">
                    <span>{edition.page1Caption}</span>
                    <a
                      href={edition.page1Full}
                      download={`${edition.downloadPrefix}-mat1.png`}
                      className="text-[#6B2D5C] hover:underline whitespace-nowrap"
                    >
                      Tải ảnh Mặt 1
                    </a>
                  </div>
                  <img
                    src={edition.page1Full}
                    alt={edition.page1Caption}
                    className="block h-auto w-full select-none"
                  />
                </div>

                <div className="mx-auto max-w-[1086px] overflow-hidden rounded-xl border border-[#172d35]/15 bg-white shadow-sm">
                  <div className="flex items-center justify-between border-b border-[#172d35]/10 bg-[#f6f1e4] px-4 py-2 text-xs font-semibold text-[#142b36]">
                    <span>{edition.page2Caption}</span>
                    <a
                      href={edition.page2Full}
                      download={`${edition.downloadPrefix}-mat2.png`}
                      className="text-[#6B2D5C] hover:underline whitespace-nowrap"
                    >
                      Tải ảnh Mặt 2
                    </a>
                  </div>
                  <img
                    src={edition.page2Full}
                    alt={edition.page2Caption}
                    className="block h-auto w-full select-none"
                  />
                </div>
              </motion.div>
            ) : viewMode === 'outside' ? (
              <motion.div
                key={`mode-outside-${edition.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={FIGMA_QUICK}
              >
                <div className="mx-auto max-w-[1086px] overflow-hidden rounded-xl border border-[#172d35]/15 bg-white shadow-sm">
                  <img
                    src={edition.page1Full}
                    alt={edition.page1Caption}
                    className="block h-auto w-full select-none"
                  />
                </div>
              </motion.div>
            ) : viewMode === 'inside' ? (
              <motion.div
                key={`mode-inside-${edition.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={FIGMA_QUICK}
              >
                <div className="mx-auto max-w-[1086px] overflow-hidden rounded-xl border border-[#172d35]/15 bg-white shadow-sm">
                  <img
                    src={edition.page2Full}
                    alt={edition.page2Caption}
                    className="block h-auto w-full select-none"
                  />
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="mode-canva"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={FIGMA_QUICK}
                className="space-y-4"
              >
                <div className="grid gap-3 md:grid-cols-2">
                  {CANVA_BROCHURES.map((c, idx) => {
                    const isSelected = idx === activeCanvaIdx;
                    return (
                      <div
                        key={c.id}
                        className={`flex flex-col justify-between rounded-2xl border p-4 transition-colors ${
                          isSelected
                            ? 'border-[#6B2D5C] bg-white shadow-xs'
                            : 'border-[#172d35]/12 bg-[#f5f1e7]'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#6B2D5C]">
                              {c.label}
                            </div>
                            <h4 className="mt-0.5 font-serif text-base font-semibold text-[#142b36]">
                              {c.title}
                            </h4>
                            <p className="mt-1 text-xs leading-relaxed text-[#4f5d59]">{c.role}</p>
                          </div>
                          <div className="shrink-0 rounded-lg border border-[#172d35]/12 bg-white p-1">
                            <QRCodeSVG
                              value={c.shortUrl}
                              size={52}
                              fgColor="#6B2D5C"
                              bgColor="#ffffff"
                            />
                          </div>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[#172d35]/10 pt-2">
                          <button
                            type="button"
                            onClick={() => setActiveCanvaIdx(idx)}
                            className={`min-h-[38px] rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                              isSelected
                                ? 'bg-[#142b36] text-white'
                                : 'border border-[#172d35]/20 bg-white text-[#142b36] hover:bg-[#efeae0]'
                            }`}
                          >
                            {isSelected ? 'Đang xem mẫu này' : 'Xem khung nhúng'}
                          </button>
                          <a
                            href={c.shortUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[38px] items-center gap-1 rounded-full bg-[#6B2D5C] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#532047]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            Mở trên Canva
                          </a>
                          <button
                            type="button"
                            onClick={() => handleCopyCanvaLink(c)}
                            className="inline-flex min-h-[38px] items-center gap-1 rounded-full border border-[#172d35]/18 bg-white px-3 py-1.5 text-xs font-medium text-[#384845] hover:bg-[#efeae0]"
                          >
                            {copiedCanvaId === c.id ? (
                              <>
                                <Check className="h-3.5 w-3.5 text-[#15803d]" />
                                Đã chép
                              </>
                            ) : (
                              'Chép link'
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="overflow-hidden rounded-2xl border border-[#172d35]/15 bg-white shadow-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#172d35]/10 bg-[#f6f1e4] px-4 py-2.5 text-xs">
                    <span className="font-semibold text-[#142b36]">
                      {activeCanva.title} ·{' '}
                      <span className="font-mono text-[#6B2D5C]">{activeCanva.shortUrl}</span>
                    </span>
                    <a
                      href={activeCanva.shortUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[#6B2D5C] hover:underline"
                    >
                      Mở toàn màn hình trên Canva <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                  <div className="relative aspect-[16/10] w-full bg-[#f4efe3]">
                    <iframe
                      title={activeCanva.title}
                      src={activeCanva.embedUrl}
                      loading="lazy"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Print Footer Strip */}
        <div className="mt-5 flex flex-col justify-between gap-3 rounded-2xl border border-[#172d35]/10 bg-[#f4efe3] px-4 py-3 text-xs text-[#4f5d59] sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#8C1D14]" />
            <span>
              Khổ in chuẩn <strong className="text-[#142b36]">A4 ngang 2 mặt (lật cạnh ngắn)</strong> · Giữ nguyên bản thiết kế gốc khi xem trên điện thoại, máy tính bảng và máy tính.
            </span>
          </div>
          <button
            type="button"
            onClick={handlePrintBrochure}
            className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-[#700000] hover:underline whitespace-nowrap"
          >
            <Printer className="h-3.5 w-3.5" />
            Xuất &amp; In Brochure ngay →
          </button>
        </div>
      </motion.div>
      {printPortal}
    </>
  );
}
