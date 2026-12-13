import { useEffect, useMemo, useState, type KeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { QRCodeSVG } from 'qrcode.react';
import { motion, AnimatePresence, type PanInfo } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Download,
  Printer,
  RotateCw,
  Check,
  Sparkles,
  BookOpen,
  Layers,
  Copy,
  Pause,
  Play,
} from 'lucide-react';
import { HERITAGE_ITEMS, type HeritageItem } from '../data/heritageData';
import { FIGMA_GENTLE, FIGMA_QUICK, FIGMA_VIEWPORT } from '../utils/figmaMotion';

export const POCKET_CANVA_SOURCE = {
  id: 'canva-pocket-01',
  label: 'Canva Sổ tay bỏ túi',
  title: 'Sổ tay nhỏ khoen tròn · Trạm Đọc O2O',
  shortUrl: 'https://canva.link/if7nkkszwf2h7d6',
  embedUrl:
    'https://www.canva.com/design/DAHcrk_xtM8/-KgWRa8nNtAmWLgTVeqNog/view?embed',
  description:
    'Mẫu sổ tay bỏ túi gáy khoen tròn lật từng trang gọn nhẹ, đồng hành cùng bạn đọc khi tham quan di sản Huế.',
};

interface PocketCardItem {
  id: string;
  pageNumber: string;
  tabLabel: string;
  kicker: string;
  title: string;
  subtitle?: string;
  kind: 'cover' | 'intro' | 'slice' | 'critical' | 'qr';
  body?: string;
  bullets?: string[];
  accentColor: string;
  paperTint: string;
}

interface TramDocPocketFlipbookProps {
  selectedBookId: string;
  onSelectBookId: (id: string) => void;
  onNotify: (msg: string) => void;
  isPrintActive: boolean;
  onRequestPrint: () => void;
}

function escapeHtml(raw: string): string {
  return raw
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildPocketCards(book: HeritageItem, memoNote: string): PocketCardItem[] {
  const cards: PocketCardItem[] = [
    {
      id: `${book.id}-cover`,
      pageNumber: '01',
      tabLabel: 'Bìa sổ',
      kicker: 'Trạm 01 · Sổ tay bỏ túi khoen tròn',
      title: book.bookTitle,
      subtitle: book.subtitle ?? book.author,
      kind: 'cover',
      body: book.shortDesc,
      accentColor: '#700000',
      paperTint: '#FDF9EE',
    },
    {
      id: `${book.id}-intro`,
      pageNumber: '02',
      tabLabel: 'Mở trang',
      kicker: 'Giới thiệu tác phẩm',
      title: book.shortName,
      subtitle: `${book.author} · ${book.publisher}`,
      kind: 'intro',
      body: book.chapter1Excerpt,
      bullets: book.highlights,
      accentColor: '#142b36',
      paperTint: '#FFFDF6',
    },
  ];

  const slices = book.sliceSections ?? [];
  slices.forEach((slice, index) => {
    const num = String(index + 3).padStart(2, '0');
    cards.push({
      id: `${book.id}-slice-${slice.number}`,
      pageNumber: num,
      tabLabel: `Lát cắt ${slice.number}`,
      kicker: `${book.sliceHeading ?? 'Lát cắt di sản'} · Mục ${slice.number}`,
      title: slice.title,
      kind: 'slice',
      body: slice.body,
      accentColor: index % 2 === 0 ? '#6B2D5C' : '#8d5228',
      paperTint: index % 2 === 0 ? '#FCF8F1' : '#FAF5E8',
    });
  });

  const criticalNum = String(cards.length + 1).padStart(2, '0');
  cards.push({
    id: `${book.id}-critical`,
    pageNumber: criticalNum,
    tabLabel: 'Phản biện',
    kicker: 'Lăng kính liên môn & Câu hỏi gợi mở',
    title: 'Đọc sâu – Nghĩ khác – Kết nối Huế',
    kind: 'critical',
    body: book.practicalJourneyNote ?? book.criticalPrompt,
    bullets: [
      ...(book.reflectionQuestions ?? []).slice(0, 2),
      `Lịch sử: ${book.interdisciplinaryLens.history}`,
      `Đương đại: ${book.interdisciplinaryLens.contemporary}`,
    ],
    accentColor: '#143B4D',
    paperTint: '#F8F4EA',
  });

  const qrNum = String(cards.length + 1).padStart(2, '0');
  cards.push({
    id: `${book.id}-qr`,
    pageNumber: qrNum,
    tabLabel: 'QR & Ghi chú',
    kicker: 'Kết nối O2O & Bản Canva sổ tay',
    title: 'Quét mã mở bản đồ & ghi chép nhanh',
    kind: 'qr',
    body: memoNote.trim() || 'Mang theo sổ tay khoen tròn khi tham quan thực địa hoặc đến thư viện THPT Nguyễn Trường Tộ.',
    accentColor: '#6B2D5C',
    paperTint: '#FFFDF7',
  });

  return cards;
}

function buildStandalonePocketHtml(
  book: HeritageItem,
  cards: PocketCardItem[],
  origin: string
): string {
  const coverUrl = book.book3d?.front ? `${origin}${book.book3d.front}` : '';
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>Sổ tay khoen tròn · ${escapeHtml(book.shortName)} — Thư viện mở NTT</title>
<style>
  @page { size: A4 landscape; margin: 8mm; }
  * { box-sizing: border-box; }
  body {
    margin: 0;
    padding: 14px;
    font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    background: #efe6d4;
    color: #142b36;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .bar {
    max-width: 1120px;
    margin: 0 auto 12px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 11px 16px;
    border-radius: 12px;
    background: #142b36;
    color: #fbf8f0;
    font-size: 13px;
  }
  .bar button {
    border: 0;
    border-radius: 999px;
    padding: 8px 16px;
    font-weight: 700;
    background: #d5b77f;
    color: #142b36;
    cursor: pointer;
  }
  .grid {
    max-width: 1120px;
    margin: 0 auto;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 10px;
  }
  .card {
    position: relative;
    min-height: 220px;
    padding: 18px 15px 14px 15px;
    background: #fffdf6;
    border: 1.5px dashed #8d5228;
    border-radius: 10px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    page-break-inside: avoid;
    break-inside: avoid;
  }
  .punch {
    position: absolute;
    top: 10px;
    left: 10px;
    width: 16px;
    height: 16px;
    border-radius: 999px;
    border: 1.5px solid #8d5228;
    background: #efe6d4;
  }
  .head {
    padding-left: 22px;
    display: flex;
    justify-content: space-between;
    font-size: 10px;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: #6b2d5c;
  }
  h3 {
    font-family: Georgia, "Times New Roman", serif;
    font-size: 14.5px;
    line-height: 1.25;
    margin: 7px 0 5px;
    color: #142b36;
  }
  p, li {
    font-size: 10.5px;
    line-height: 1.48;
    color: #364542;
    margin: 0;
  }
  ul { padding-left: 14px; margin: 5px 0 0; }
  li { margin-bottom: 3px; }
  .foot {
    margin-top: 8px;
    padding-top: 6px;
    border-top: 1px solid #e3d7be;
    display: flex;
    justify-content: space-between;
    font-size: 9.5px;
    color: #5c7068;
  }
  @media print {
    body { padding: 0; background: #ffffff; }
    .bar { display: none; }
    .grid { max-width: none; gap: 6mm; }
  }
</style>
</head>
<body>
  <div class="bar">
    <div><strong>Sổ tay bỏ túi khoen tròn</strong> · Cắt theo đường nét đứt, bấm lỗ tròn góc trái trên &amp; xỏ khoen kim loại</div>
    <button onclick="window.print()">In / Xuất PDF thẻ sổ tay (A4)</button>
  </div>
  <div class="grid">
    ${cards
      .map(
        (c) => `
      <article class="card">
        <span class="punch" title="Vị trí bấm lỗ xỏ khoen"></span>
        <div>
          <div class="head">
            <span>${escapeHtml(c.kicker)}</span>
            <span>#${escapeHtml(c.pageNumber)}</span>
          </div>
          <h3>${escapeHtml(c.title)}</h3>
          ${c.kind === 'cover' && coverUrl ? `<img src="${escapeHtml(coverUrl)}" alt="" style="height:70px;width:auto;border-radius:4px;margin:4px 0;" />` : ''}
          ${c.body ? `<p>${escapeHtml(c.body.slice(0, 320))}${c.body.length > 320 ? '…' : ''}</p>` : ''}
          ${
            c.bullets && c.bullets.length > 0
              ? `<ul>${c.bullets
                  .slice(0, 3)
                  .map((b) => `<li>${escapeHtml(b)}</li>`)
                  .join('')}</ul>`
              : ''
          }
          ${
            c.kind === 'qr'
              ? `<p style="margin-top:6px;"><strong>Canva sổ tay:</strong> https://canva.link/if7nkkszwf2h7d6<br/><strong>Kệ sách:</strong> ${escapeHtml(book.shelfLocation)}</p>`
              : ''
          }
        </div>
        <div class="foot">
          <span>${escapeHtml(book.libCode)}</span>
          <span>Thư viện mở NTT · Chạm vào Huế</span>
        </div>
      </article>
    `
      )
      .join('')}
  </div>
</body>
</html>`;
}

export function TramDocPocketFlipbook({
  selectedBookId,
  onSelectBookId,
  onNotify,
  isPrintActive,
  onRequestPrint,
}: TramDocPocketFlipbookProps) {
  const [studioTab, setStudioTab] = useState<'flipbook' | 'canva'>('flipbook');
  const [spreadMode, setSpreadMode] = useState<'fan' | 'neat'>('fan');
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [autoFlip, setAutoFlip] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [memoNote, setMemoNote] = useState<string>('');

  const book = useMemo(
    () => HERITAGE_ITEMS.find((b) => b.id === selectedBookId) ?? HERITAGE_ITEMS[0],
    [selectedBookId]
  );

  const cards = useMemo(() => buildPocketCards(book, memoNote), [book, memoNote]);

  useEffect(() => {
    setCurrentIdx(0);
    setDirection(1);
  }, [book.id]);

  useEffect(() => {
    if (!autoFlip || studioTab !== 'flipbook') return;
    const id = window.setInterval(() => {
      setDirection(1);
      setCurrentIdx((prev) => (prev + 1) % cards.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, [autoFlip, studioTab, cards.length]);

  const goToIndex = (nextIdx: number) => {
    if (nextIdx === currentIdx) return;
    const wrapped = (nextIdx + cards.length) % cards.length;
    setDirection(nextIdx >= currentIdx ? 1 : -1);
    setCurrentIdx(wrapped);
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIdx((prev) => (prev + 1) % cards.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIdx((prev) => (prev - 1 + cards.length) % cards.length);
  };

  const handleCardDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -48 || info.velocity.x < -300) {
      handleNext();
    } else if (info.offset.x > 48 || info.velocity.x > 300) {
      handlePrev();
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight' || e.key === ' ') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  const handleCopyCanva = async () => {
    try {
      await navigator.clipboard.writeText(POCKET_CANVA_SOURCE.shortUrl);
      setCopiedLink(true);
      onNotify(`Đã sao chép liên kết sổ tay Canva: ${POCKET_CANVA_SOURCE.shortUrl}`);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      onNotify(`Liên kết sổ tay Canva: ${POCKET_CANVA_SOURCE.shortUrl}`);
    }
  };

  const handleDownloadCardsHtml = () => {
    const origin = typeof window !== 'undefined' ? window.location.origin : '';
    const html = buildStandalonePocketHtml(book, cards, origin);
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `so-tay-khoen-tron-${book.id}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onNotify(`Đã tải tệp so-tay-khoen-tron-${book.id}.html (đã đánh dấu lỗ bấm khoen tròn)!`);
  };

  const handlePrintCards = () => {
    onRequestPrint();
    onNotify('Đang mở bản in A4 thẻ Sổ tay khoen tròn (cắt theo đường nét đứt và bấm lỗ góc trái).');
    window.setTimeout(() => {
      window.print();
    }, 120);
  };

  const activeCard = cards[currentIdx] ?? cards[0];

  // Stacked background cards rendered behind the active top card, fanned smoothly from the top-left ring pivot
  const trailingCards = useMemo(() => {
    const result: Array<{ card: PocketCardItem; index: number; stackOffset: number }> = [];
    const maxVisible = Math.min(cards.length - 1, 7);
    for (let offset = maxVisible; offset >= 1; offset--) {
      const idx = (currentIdx + offset) % cards.length;
      result.push({
        card: cards[idx],
        index: idx,
        stackOffset: offset,
      });
    }
    return result;
  }, [cards, currentIdx]);

  const pocketPrintPortal =
    isPrintActive && typeof document !== 'undefined'
      ? createPortal(
          <div id="ntt-pocket-print-root" className="hidden print:block text-[#142b36]">
            <div className="mb-2 flex items-center justify-between border-b border-[#8d5228]/40 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-[#6B2D5C]">
              <span>
                Sổ tay bỏ túi khoen tròn · {book.bookTitle} ({cards.length} thẻ · Cắt viền nét đứt &amp; bấm lỗ tròn góc trái trên)
              </span>
              <span>{book.libCode} · Canva: canva.link/if7nkkszwf2h7d6</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {cards.map((card) => (
                <article
                  key={card.id}
                  className="relative flex min-h-[58mm] flex-col justify-between rounded-lg border-[1.5px] border-dashed border-[#8d5228]/75 bg-[#fffdf7] p-3.5 break-inside-avoid"
                >
                  {/* Punch hole marker */}
                  <span
                    aria-hidden="true"
                    className="absolute left-2.5 top-2.5 h-3.5 w-3.5 rounded-full border border-[#8d5228] bg-[#f4ebd2]"
                  />
                  <div>
                    <div className="flex items-center justify-between pl-5 text-[8.5px] font-bold uppercase tracking-wider text-[#6B2D5C]">
                      <span className="truncate">{card.kicker}</span>
                      <span className="font-mono">#{card.pageNumber}</span>
                    </div>
                    <h4 className="mt-1.5 font-serif text-xs font-bold leading-snug text-[#142b36]">
                      {card.title}
                    </h4>
                    {card.body && (
                      <p className="mt-1 text-[9.5px] leading-relaxed text-[#384845] line-clamp-5">
                        {card.body}
                      </p>
                    )}
                    {card.bullets && card.bullets.length > 0 && (
                      <ul className="mt-1 list-disc space-y-0.5 pl-3.5 text-[9px] text-[#384845]">
                        {card.bullets.slice(0, 3).map((b) => (
                          <li key={b} className="line-clamp-2">
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}
                    {card.kind === 'qr' && (
                      <div className="mt-2 flex items-center gap-2">
                        <QRCodeSVG
                          value={POCKET_CANVA_SOURCE.shortUrl}
                          size={44}
                          fgColor="#6B2D5C"
                          bgColor="#ffffff"
                        />
                        <div className="text-[8.5px] leading-snug text-[#4f5d59]">
                          <strong>Canva Sổ tay:</strong> canva.link/if7nkkszwf2h7d6
                          <br />
                          {book.shelfLocation}
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="mt-2 flex items-center justify-between border-t border-[#172d35]/12 pt-1 text-[8px] text-[#5c7068]">
                    <span>{book.libCode}</span>
                    <span>Thư viện mở NTT</span>
                  </div>
                </article>
              ))}
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <motion.div
        id="tram-doc-flipbook"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={FIGMA_VIEWPORT}
        transition={FIGMA_GENTLE}
        className="mt-8 rounded-3xl border border-[#b78c50]/45 bg-[#fbf7eb] p-5 shadow-xs sm:p-7"
      >
        {/* Top Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#172d35]/12 pb-5 lg:flex-row lg:items-end">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#8d5228]">
              Sổ Tay Bỏ Túi Khoen Tròn · Lật Trang Trực Quan
            </div>
            <h3 className="mt-1.5 font-serif text-2xl font-semibold tracking-tight text-[#142b36] sm:text-3xl text-balance">
              Lật xòe từng trang di sản trên chiếc sổ khoen kim loại.
            </h3>
            <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-[#4f5d59] sm:text-sm">
              Vuốt ngang, nhấn mũi tên hoặc chạm trực tiếp vào mép thẻ xòe quạt để lật trang mượt mà — đồng thời xem &amp; in từ thiết kế{' '}
              <strong className="text-[#6B2D5C]">Canva sổ nhỏ bỏ túi</strong>.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              transition={FIGMA_QUICK}
              onClick={handlePrintCards}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#700000] px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#520000] whitespace-nowrap"
            >
              <Printer className="h-4 w-4" />
              In thẻ sổ khoen tròn (A4)
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              transition={FIGMA_QUICK}
              onClick={handleDownloadCardsHtml}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#142b36] px-4 py-2 text-xs font-semibold text-white hover:bg-[#234554] whitespace-nowrap"
            >
              <Download className="h-4 w-4" />
              Tải mẫu cắt thẻ
            </motion.button>
          </div>
        </div>

        {/* Mode Switcher + Canva Quick Pill + Book Selector */}
        <div className="mt-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Chế độ Sổ tay bỏ túi"
            className="no-scrollbar flex items-center gap-1 overflow-x-auto rounded-full bg-[#efe7d3] p-1"
          >
            {[
              { id: 'flipbook' as const, label: 'Lật Sổ Khoen Tròn', icon: BookOpen },
              { id: 'canva' as const, label: 'Xem Bản Canva Gốc', icon: Sparkles },
            ].map((tab) => {
              const active = studioTab === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStudioTab(tab.id)}
                  className={`relative inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    active ? 'text-white' : 'text-[#4a5a56] hover:text-[#142b36]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pocket-studio-tab"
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

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Chọn sách cho sổ tay bỏ túi"
              value={book.id}
              onChange={(e) => onSelectBookId(e.target.value)}
              className="h-10 rounded-full border border-[#172d35]/18 bg-white px-3.5 text-xs font-semibold text-[#142b36]"
            >
              {HERITAGE_ITEMS.map((item) => (
                <option key={item.id} value={item.id}>
                  [{item.libCode}] {item.shortName}
                </option>
              ))}
            </select>

            <a
              href={POCKET_CANVA_SOURCE.shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#6B2D5C]/30 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#6B2D5C] hover:bg-[#F8EFF6] whitespace-nowrap"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Mở Canva Sổ Tay
            </a>
          </div>
        </div>

        {/* Workspace Stage */}
        <div className="mt-5">
          <AnimatePresence mode="wait">
            {studioTab === 'canva' ? (
              <motion.div
                key="pocket-canva-view"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={FIGMA_QUICK}
                className="space-y-4"
              >
                <div className="flex flex-col justify-between gap-4 rounded-2xl border border-[#6B2D5C]/25 bg-white p-4 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-3.5">
                    <div className="shrink-0 rounded-xl border border-[#172d35]/12 bg-[#fcfaf5] p-1.5">
                      <QRCodeSVG
                        value={POCKET_CANVA_SOURCE.shortUrl}
                        size={64}
                        fgColor="#6B2D5C"
                        bgColor="#ffffff"
                      />
                    </div>
                    <div>
                      <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#6B2D5C]">
                        {POCKET_CANVA_SOURCE.label}
                      </div>
                      <h4 className="mt-0.5 font-serif text-lg font-semibold text-[#142b36]">
                        {POCKET_CANVA_SOURCE.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#4f5d59]">
                        {POCKET_CANVA_SOURCE.description}
                      </p>
                      <div className="mt-1 font-mono text-[11px] text-[#6B2D5C]">
                        {POCKET_CANVA_SOURCE.shortUrl}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleCopyCanva}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#172d35]/18 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#142b36] hover:bg-[#f4efe3]"
                    >
                      {copiedLink ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#15803d]" />
                          Đã chép link
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          Chép liên kết
                        </>
                      )}
                    </button>
                    <a
                      href={POCKET_CANVA_SOURCE.shortUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[#6B2D5C] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#532047]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Mở trên Canva
                    </a>
                  </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-[#172d35]/15 bg-white shadow-xs">
                  <div className="relative aspect-[16/10] w-full bg-[#f4efe3]">
                    <iframe
                      title={POCKET_CANVA_SOURCE.title}
                      src={POCKET_CANVA_SOURCE.embedUrl}
                      loading="lazy"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#172d35]/10 bg-[#faf7ee] px-4 py-2.5 text-[11px] text-[#4f5d59]">
                    <span>
                      Nếu link Canva đang ở chế độ riêng tư của tài khoản cá nhân, hãy chuyển sang tab “Lật Sổ Khoen Tròn” để thao tác trực tiếp hoặc nhấn “Mở trên Canva”.
                    </span>
                    <button
                      type="button"
                      onClick={() => setStudioTab('flipbook')}
                      className="font-semibold text-[#142b36] hover:underline whitespace-nowrap"
                    >
                      Quay lại Lật Sổ Khoen Tròn →
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="pocket-flipbook-view"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={FIGMA_QUICK}
                onKeyDown={handleKeyDown}
                tabIndex={0}
                aria-label="Không gian lật sổ tay khoen tròn — nhấn mũi tên trái phải hoặc vuốt ngang để lật trang"
                className="grid gap-6 focus:outline-none lg:grid-cols-[1.15fr_0.85fr] lg:items-center"
              >
                {/* Left: Warm Wood Desk Stage with Tactile Ring-Bound Fanned Cardstock Deck */}
                <div
                  className="relative flex min-h-[430px] flex-col justify-between overflow-hidden rounded-3xl border border-[#b9771d]/40 p-4 shadow-inner sm:min-h-[470px] sm:p-6"
                  style={{
                    background:
                      'radial-gradient(circle at 35% 30%, #e5a336 0%, #cf8921 55%, #b87316 100%)',
                  }}
                >
                  {/* Top Control Overlay on Wood Stage */}
                  <div className="relative z-30 flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1 rounded-full bg-[#142b36]/82 p-1 backdrop-blur-xs">
                      <button
                        type="button"
                        onClick={() => setSpreadMode('fan')}
                        className={`min-h-[32px] rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                          spreadMode === 'fan'
                            ? 'bg-[#FFD99B] text-[#142b36]'
                            : 'text-white/85 hover:text-white'
                        }`}
                      >
                        <span className="inline-flex items-center gap-1">
                          <Layers className="h-3 w-3" />
                          Xòe quạt
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSpreadMode('neat')}
                        className={`min-h-[32px] rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                          spreadMode === 'neat'
                            ? 'bg-[#FFD99B] text-[#142b36]'
                            : 'text-white/85 hover:text-white'
                        }`}
                      >
                        Xếp gọn
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setAutoFlip((v) => !v)}
                        className="inline-flex min-h-[32px] items-center gap-1 rounded-full bg-[#142b36]/82 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-xs hover:bg-[#142b36]"
                      >
                        {autoFlip ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                        {autoFlip ? 'Dừng lật' : 'Tự lật'}
                      </button>
                      <span className="rounded-full bg-[#142b36]/82 px-3 py-1 font-mono text-[11px] font-semibold text-[#FFD99B] tabular-nums backdrop-blur-xs">
                        {activeCard.pageNumber}/{String(cards.length).padStart(2, '0')}
                      </span>
                    </div>
                  </div>

                  {/* Ring-Bound Cardstock Deck Stage */}
                  <div className="relative mx-auto my-4 flex h-[310px] w-full max-w-[390px] items-center justify-center sm:h-[325px] sm:max-w-[430px]">
                    {/* Back Silver Ring Arc (passes behind the punched cards) */}
                    <svg
                      viewBox="0 0 120 120"
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1 top-1 z-0 h-20 w-20 sm:left-2 sm:top-2 sm:h-24 sm:w-24"
                    >
                      <defs>
                        <linearGradient id="ring-chrome-back" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#6f7479" />
                          <stop offset="50%" stopColor="#d7dbe0" />
                          <stop offset="100%" stopColor="#4f5459" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M 52 24 A 34 34 0 1 0 34 86"
                        fill="none"
                        stroke="url(#ring-chrome-back)"
                        strokeWidth="6.5"
                        strokeLinecap="round"
                      />
                    </svg>

                    {/* Trailing Fanned Cards Behind Active Top Card */}
                    {trailingCards.map(({ card, index, stackOffset }) => {
                      const fanAngle =
                        spreadMode === 'fan'
                          ? stackOffset * 5.2
                          : stackOffset * 0.9;
                      const shiftY = spreadMode === 'fan' ? stackOffset * 3 : stackOffset * 2;
                      const shiftX = spreadMode === 'fan' ? stackOffset * 1.5 : stackOffset * 1.5;

                      return (
                        <motion.button
                          key={card.id}
                          type="button"
                          onClick={() => goToIndex(index)}
                          aria-label={`Lật nhanh sang trang ${card.pageNumber}: ${card.title}`}
                          animate={{
                            rotate: fanAngle,
                            x: shiftX,
                            y: shiftY,
                            scale: 1 - stackOffset * 0.008,
                          }}
                          transition={FIGMA_GENTLE}
                          style={{
                            transformOrigin: '28px 28px',
                            zIndex: 10 - stackOffset,
                            backgroundColor: card.paperTint,
                          }}
                          className="absolute inset-x-4 top-5 bottom-3 cursor-pointer rounded-xl border border-[#cfc4ad] text-left shadow-[0_6px_18px_rgba(32,20,6,0.2)] transition-shadow hover:border-[#8d5228]"
                        >
                          {/* Punched Ring Hole on every background card */}
                          <span
                            aria-hidden="true"
                            className="absolute left-4 top-4 h-4 w-4 rounded-full border border-[#b7a98d] bg-[#cf8921]/85 shadow-inner"
                          />
                          {/* Bottom edge label peek when fanned */}
                          {spreadMode === 'fan' && stackOffset <= 4 && (
                            <span className="absolute bottom-2 right-3 font-mono text-[9.5px] font-semibold text-[#7b6c55] opacity-75">
                              #{card.pageNumber} · {card.tabLabel}
                            </span>
                          )}
                        </motion.button>
                      );
                    })}

                    {/* Active Interactive Front Card (Swipeable + Smooth Flip Around Ring Pivot) */}
                    <AnimatePresence mode="popLayout" custom={direction}>
                      <motion.div
                        key={activeCard.id}
                        custom={direction}
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.28}
                        onDragEnd={handleCardDragEnd}
                        whileDrag={{ scale: 1.01, rotate: -3 }}
                        variants={{
                          enter: (dir: number) => ({
                            rotate: dir >= 0 ? -34 : 18,
                            x: dir >= 0 ? -42 : 42,
                            y: -14,
                            opacity: 0,
                            scale: 0.96,
                          }),
                          center: {
                            rotate: 0,
                            x: 0,
                            y: 0,
                            opacity: 1,
                            scale: 1,
                          },
                          exit: (dir: number) => ({
                            rotate: dir >= 0 ? -42 : 26,
                            x: dir >= 0 ? -70 : 70,
                            y: -18,
                            opacity: 0,
                            scale: 0.95,
                          }),
                        }}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                          type: 'spring',
                          stiffness: 300,
                          damping: 26,
                          mass: 0.85,
                        }}
                        style={{
                          transformOrigin: '28px 28px',
                          zIndex: 20,
                          backgroundColor: activeCard.paperTint,
                        }}
                        className="absolute inset-x-4 top-5 bottom-3 flex cursor-grab flex-col justify-between rounded-xl border border-[#d6cbb4] p-5 shadow-[0_14px_34px_rgba(32,20,6,0.28)] active:cursor-grabbing sm:p-6"
                      >
                        {/* Top-Left Ring Hole Grommet */}
                        <span
                          aria-hidden="true"
                          className="absolute left-4 top-4 h-4 w-4 rounded-full border border-[#9f8f71] bg-[#cf8921]/90 shadow-[inset_0_2px_3px_rgba(0,0,0,0.35)]"
                        />

                        {/* Card Top Header (offset cleanly past ring hole) */}
                        <div className="pl-7">
                          <div className="flex items-center justify-between gap-2">
                            <span
                              className="text-[10px] font-bold uppercase tracking-[0.12em] truncate"
                              style={{ color: activeCard.accentColor }}
                            >
                              {activeCard.kicker}
                            </span>
                            <span className="shrink-0 font-mono text-[10.5px] font-bold text-[#756750] tabular-nums">
                              TRANG {activeCard.pageNumber}
                            </span>
                          </div>
                          <h4 className="mt-1.5 font-serif text-lg font-bold leading-snug text-[#142b36] sm:text-xl text-balance">
                            {activeCard.title}
                          </h4>
                          {activeCard.subtitle && (
                            <p className="mt-0.5 text-[11px] font-medium italic text-[#6B2D5C] line-clamp-1">
                              {activeCard.subtitle}
                            </p>
                          )}
                        </div>

                        {/* Card Scrollable Core Body */}
                        <div className="no-scrollbar my-2.5 flex-1 overflow-y-auto pr-1 text-xs leading-relaxed text-[#344340]">
                          {activeCard.kind === 'cover' && (
                            <div className="flex items-center gap-3.5">
                              {book.book3d?.front && (
                                <img
                                  src={book.book3d.front}
                                  alt={book.bookTitle}
                                  referrerPolicy="no-referrer"
                                  className="h-28 w-auto shrink-0 rounded border border-[#b78c50]/40 object-contain shadow-sm"
                                />
                              )}
                              <div>
                                <p className="text-[11.5px] leading-relaxed text-[#384845] line-clamp-5">
                                  {activeCard.body}
                                </p>
                                <div className="mt-2 font-mono text-[10px] font-semibold text-[#8d5228]">
                                  {book.libCode} · {book.shelfLocation}
                                </div>
                              </div>
                            </div>
                          )}

                          {activeCard.kind === 'intro' && (
                            <div className="space-y-2">
                              <p className="line-clamp-5">{activeCard.body}</p>
                              {activeCard.bullets && (
                                <ul className="space-y-1 text-[11px] text-[#4a5a56]">
                                  {activeCard.bullets.slice(0, 2).map((b) => (
                                    <li key={b} className="flex items-start gap-1.5">
                                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#6B2D5C]" />
                                      <span className="line-clamp-2">{b}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          )}

                          {activeCard.kind === 'slice' && (
                            <p className="text-[12.5px] leading-[1.7] text-[#293734]">
                              {activeCard.body}
                            </p>
                          )}

                          {activeCard.kind === 'critical' && (
                            <div className="space-y-1.5">
                              <p className="font-medium text-[#142b36]">{activeCard.body}</p>
                              {activeCard.bullets && (
                                <ul className="space-y-1 text-[11px] text-[#455451]">
                                  {activeCard.bullets.slice(0, 3).map((b) => (
                                    <li key={b} className="flex items-start gap-1.5">
                                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#143B4D]" />
                                      <span className="line-clamp-2">{b}</span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          )}

                          {activeCard.kind === 'qr' && (
                            <div className="flex items-center gap-3.5">
                              <div className="shrink-0 rounded-lg border border-[#172d35]/12 bg-white p-1.5">
                                <QRCodeSVG
                                  value={POCKET_CANVA_SOURCE.shortUrl}
                                  size={78}
                                  fgColor="#6B2D5C"
                                  bgColor="#ffffff"
                                />
                              </div>
                              <div className="space-y-1 text-[11px]">
                                <div className="font-semibold text-[#142b36]">
                                  Quét mở bản Canva sổ tay
                                </div>
                                <p className="text-[#4f5d59] line-clamp-3">{activeCard.body}</p>
                                <div className="text-[10px] text-[#6B2D5C]">
                                  Email: khoahockithuat222@gmail.com
                                </div>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Card Footer */}
                        <div className="flex items-center justify-between border-t border-[#172d35]/10 pt-2 text-[10px] text-[#6b5d47]">
                          <span className="font-semibold text-[#142b36]">{book.shortName}</span>
                          <span>Vuốt ngang hoặc chạm trang để lật ↻</span>
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    {/* Front Chrome Binder Ring Clasp Arc (loops right through the punched hole!) */}
                    <svg
                      viewBox="0 0 120 120"
                      aria-hidden="true"
                      className="pointer-events-none absolute left-1 top-1 z-30 h-20 w-20 sm:left-2 sm:top-2 sm:h-24 sm:w-24"
                    >
                      <defs>
                        <linearGradient id="ring-chrome-front" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#f8fafc" />
                          <stop offset="35%" stopColor="#c7cdd4" />
                          <stop offset="70%" stopColor="#666c73" />
                          <stop offset="100%" stopColor="#eef2f6" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M 52 24 A 34 34 0 0 1 68 58 A 34 34 0 0 1 56 80"
                        fill="none"
                        stroke="url(#ring-chrome-front)"
                        strokeWidth="6.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  {/* Big Ergonomic Flip Controls on Mobile & Desktop */}
                  <div className="relative z-30 flex items-center justify-between gap-2">
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={handlePrev}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#142b36] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#1f4050]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Trang trước
                    </motion.button>

                    <button
                      type="button"
                      onClick={() => goToIndex(0)}
                      title="Quay về bìa sổ"
                      className="inline-flex min-h-[40px] items-center gap-1 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-semibold text-[#142b36] shadow-xs hover:bg-white"
                    >
                      <RotateCw className="h-3.5 w-3.5" />
                      Về bìa
                    </button>

                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.95 }}
                      onClick={handleNext}
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full bg-[#700000] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#520000]"
                    >
                      Lật tiếp
                      <ChevronRight className="h-4 w-4" />
                    </motion.button>
                  </div>
                </div>

                {/* Right: Quick Page Index Strip, Pocket Memo & Canva Link */}
                <div className="flex flex-col justify-between gap-4">
                  <div className="rounded-2xl border border-[#172d35]/12 bg-white p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-[#6B2D5C]">
                        Mục lục lật nhanh ({cards.length} tờ)
                      </div>
                      <span className="text-[11px] text-[#5c7068]">Chạm để mở ngay</span>
                    </div>

                    <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-2">
                      {cards.map((c, idx) => {
                        const active = idx === currentIdx;
                        return (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => goToIndex(idx)}
                            className={`flex min-h-[40px] items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
                              active
                                ? 'border-[#142b36] bg-[#142b36] font-semibold text-white'
                                : 'border-[#172d35]/10 bg-[#faf7ee] text-[#384845] hover:bg-[#f2ead8]'
                            }`}
                          >
                            <span
                              className={`font-mono text-[11px] tabular-nums ${
                                active ? 'text-[#FFD99B]' : 'text-[#8d5228]'
                              }`}
                            >
                              {c.pageNumber}
                            </span>
                            <span className="truncate">{c.tabLabel}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Personal Pocket Memo Input */}
                  <div className="rounded-2xl border border-[#172d35]/12 bg-[#f5efe0] p-4">
                    <label
                      htmlFor="pocket-memo-note"
                      className="block text-xs font-semibold text-[#142b36]"
                    >
                      Ghi chú cá nhân vào trang cuối sổ tay
                    </label>
                    <input
                      id="pocket-memo-note"
                      type="text"
                      value={memoNote}
                      onChange={(e) => setMemoNote(e.target.value)}
                      placeholder="VD: Ghi cảm nhận trang 03 để chia sẻ cùng CLB..."
                      className="mt-1.5 h-10 w-full rounded-xl border border-[#172d35]/18 bg-white px-3 text-xs text-[#142b36]"
                    />
                  </div>

                  {/* Linked Canva Card */}
                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#6B2D5C]/25 bg-white p-4">
                    <div className="flex items-center gap-3">
                      <div className="shrink-0 rounded-lg border border-[#172d35]/12 bg-[#fcfaf5] p-1">
                        <QRCodeSVG
                          value={POCKET_CANVA_SOURCE.shortUrl}
                          size={48}
                          fgColor="#6B2D5C"
                          bgColor="#ffffff"
                        />
                      </div>
                      <div>
                        <div className="text-[10.5px] font-bold uppercase tracking-wider text-[#6B2D5C]">
                          Thiết kế gốc trên Canva
                        </div>
                        <div className="font-mono text-xs font-semibold text-[#142b36]">
                          canva.link/if7nkkszwf2h7d6
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStudioTab('canva')}
                      className="shrink-0 rounded-full bg-[#6B2D5C] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#532047] whitespace-nowrap"
                    >
                      Xem Canva
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
      {pocketPrintPortal}
    </>
  );
}
