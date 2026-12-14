import { useMemo, useState } from 'react';
import { Search, BookOpen, MessageSquareQuote, Ticket, Box, Sparkles, Printer } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { motion } from 'motion/react';
import { HERITAGE_ITEMS, type HeritageItem, type ResourceCategory } from '../data/heritageData';
import { smoothScrollTo } from '../utils/smoothScroll';
import { Book3DViewer } from './Book3DViewer';
import { TramDocBrochureStudio } from './TramDocBrochureStudio';
import { TramDocPocketFlipbook } from './TramDocPocketFlipbook';

interface TramDocLibraryProps {
  onOpenBook: (item: HeritageItem, tab?: 'read' | '3d' | 'borrow') => void;
  onOpenCritical: (item: HeritageItem) => void;
  onNotify: (msg: string) => void;
}

const FILTERS: Array<{ id: 'all' | ResourceCategory; label: string }> = [
  { id: 'all', label: 'Tất cả tài liệu' },
  { id: 'di-tich', label: 'Di tích' },
  { id: 'danh-nhan', label: 'Danh nhân' },
  { id: 'van-hoa', label: 'Văn hóa & Ca Huế' },
];

export function TramDocLibrary({
  onOpenBook,
  onOpenCritical,
  onNotify,
}: TramDocLibraryProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | ResourceCategory>('all');
  const [spotlightBookId, setSpotlightBookId] = useState<string>(HERITAGE_ITEMS[0]?.id ?? '');
  const [activeSliceIdx, setActiveSliceIdx] = useState<number>(0);
  const [showFullIntro, setShowFullIntro] = useState<boolean>(false);
  const [printTarget, setPrintTarget] = useState<'brochure' | 'pocket'>('brochure');

  const spotlightBook = useMemo(
    () => HERITAGE_ITEMS.find((item) => item.id === spotlightBookId) ?? HERITAGE_ITEMS[0],
    [spotlightBookId]
  );

  const filteredItems = useMemo(() => {
    const q = query.trim().toLocaleLowerCase('vi');
    return HERITAGE_ITEMS.filter((item) => {
      const catMatch = filter === 'all' || item.category === filter;
      if (!catMatch) return false;
      if (!q) return true;
      const haystack = [
        item.name,
        item.shortName,
        item.bookTitle,
        item.author,
        item.categoryLabel,
        item.adminAfterMerge,
        item.shortDesc,
        item.libCode,
      ]
        .join(' ')
        .toLocaleLowerCase('vi');
      return haystack.includes(q);
    });
  }, [query, filter]);

  return (
    <section id="tram-doc" className="mx-auto max-w-[1200px] border-t border-[#8B5E34]/15 px-5 py-12 lg:px-7 lg:py-16">
      <motion.div
        initial={{ opacity: 0.9, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ type: 'spring', stiffness: 220, damping: 28 }}
        className="flex flex-col justify-between gap-4 border-b border-[#172d35]/12 pb-6 md:flex-row md:items-end"
      >
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#143B4D]">
            Trạm 01 · Trạm Đọc — Mở lối khám phá
          </div>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#142b36] sm:text-4xl text-balance">
            Những câu chuyện làm nên Huế.
          </h2>
        </div>
        <p className="max-w-md text-sm text-[#4f5d59]">
          Mỗi đầu sách cung cấp phiên bản xem 3D, các lát cắt nội dung chọn lọc, vị trí kệ tại thư
          viện trường và mã QR định vị trên bản đồ để thúc đẩy hành vi đọc sách giấy.
        </p>
      </motion.div>

      {/* Spotlight Book Switcher + Interactive 3D & Editorial Discovery */}
      {spotlightBook && (
        <motion.div
          initial={{ opacity: 0.92, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 26 }}
          className="mt-7 overflow-hidden rounded-3xl border border-[#b78c50]/45 bg-[#faf5e8] p-5 shadow-xs sm:p-7"
        >
          {HERITAGE_ITEMS.length > 1 && (
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#172d35]/10 pb-4">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#8d5228]">
                Tiêu điểm Trạm Đọc
              </span>
              <div
                className="no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-full bg-[#efe7d3] p-1"
                role="tablist"
                aria-label="Chọn sách tiêu điểm"
              >
                {HERITAGE_ITEMS.map((book) => {
                  const active = book.id === spotlightBook.id;
                  return (
                    <button
                      key={book.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setSpotlightBookId(book.id);
                        setActiveSliceIdx(0);
                        setShowFullIntro(false);
                      }}
                      className={`min-h-[36px] shrink-0 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[#142b36] text-white'
                          : 'text-[#4a5a56] hover:text-[#142b36]'
                      }`}
                    >
                      {book.shortName}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="grid items-center gap-6 lg:grid-cols-[1.04fr_0.96fr]">
            <Book3DViewer item={spotlightBook} compact />

            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#8d5228]">
                <span>{spotlightBook.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono">{spotlightBook.libCode}</span>
              </div>
              <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#142b36] sm:text-3xl text-balance">
                {spotlightBook.bookTitle}
              </h3>
              {spotlightBook.subtitle && (
                <p className="mt-1 font-serif text-base italic text-[#6B2D5C]">
                  {spotlightBook.subtitle}
                </p>
              )}
              <p className="mt-1.5 text-xs font-medium text-[#5c4b3b]">
                {spotlightBook.author} <span aria-hidden="true">·</span> {spotlightBook.publisher}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#384845]">
                {spotlightBook.shortDesc}
              </p>
              <div className="mt-3 rounded-2xl border border-[#172d35]/10 bg-white/75 px-4 py-3 text-xs leading-relaxed text-[#384845]">
                <p className={showFullIntro ? 'whitespace-pre-line' : 'line-clamp-4 whitespace-pre-line'}>
                  {spotlightBook.chapter1Excerpt}
                </p>
                <button
                  type="button"
                  onClick={() => setShowFullIntro((v) => !v)}
                  className="mt-1.5 font-semibold text-[#6B2D5C] hover:underline"
                >
                  {showFullIntro ? 'Thu gọn giới thiệu' : 'Đọc trọn phần giới thiệu trang sách →'}
                </button>
              </div>
              <div className="mt-3.5 rounded-xl border border-[#172d35]/10 bg-white/80 px-3.5 py-2.5 text-xs text-[#4f5d59]">
                Vị trí kệ: <strong className="text-[#142b36]">{spotlightBook.shelfLocation}</strong>
                <span className="mx-1.5" aria-hidden="true">·</span>
                Còn <strong className="text-[#142b36] tabular-nums">{spotlightBook.availableCopies}/{spotlightBook.totalCopies}</strong> cuốn
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onOpenBook(spotlightBook, 'read')}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#142b36] px-4 py-2 text-xs font-semibold text-white hover:bg-[#234554] whitespace-nowrap"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Đọc nội dung sách
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onOpenBook(spotlightBook, '3d')}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#8d5228] px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#73411e] whitespace-nowrap"
                >
                  <Box className="h-3.5 w-3.5" />
                  Mở rộng sách 3D
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onOpenBook(spotlightBook, 'borrow')}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#700000] px-4 py-2 text-xs font-semibold text-white hover:bg-[#520000] whitespace-nowrap"
                >
                  <Ticket className="h-3.5 w-3.5" />
                  Mượn sách giấy
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => smoothScrollTo('#tram-doc-flipbook')}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#8d5228] px-4 py-2 text-xs font-semibold text-white hover:bg-[#73411e] whitespace-nowrap"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Sổ tay khoen tròn
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => smoothScrollTo('#tram-doc-brochure')}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#6B2D5C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#532047] whitespace-nowrap"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Brochure gập &amp; In
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onOpenCritical(spotlightBook)}
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-full border border-[#172d35]/20 bg-white px-4 py-2 text-xs font-medium text-[#172d35] hover:bg-[#f1ede4] whitespace-nowrap"
                >
                  <MessageSquareQuote className="h-3.5 w-3.5" />
                  Phản biện
                </motion.button>
              </div>
            </div>
          </div>

          {/* Interactive 5 Slices & Prompts Showcase when book has sliceSections */}
          {spotlightBook.sliceSections && spotlightBook.sliceSections.length > 0 && (
            <div className="mt-7 border-t border-[#172d35]/12 pt-6">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B2D5C]">
                    {spotlightBook.sliceHeading ?? `Những lát cắt về ${spotlightBook.shortName}`}
                  </div>
                  <h4 className="mt-1 font-serif text-xl font-semibold text-[#142b36]">
                    Khám phá 5 mạch giá trị từ trang sách
                  </h4>
                </div>
                <span className="text-xs text-[#5c7068]">
                  Chọn từng lát cắt để đọc chi tiết và câu hỏi gợi mở
                </span>
              </div>

              <div className="mt-4 grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
                <div className="space-y-1.5" role="tablist" aria-label="Các lát cắt nội dung sách">
                  {spotlightBook.sliceSections.map((slice, idx) => {
                    const active = idx === activeSliceIdx;
                    return (
                      <button
                        key={slice.number}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveSliceIdx(idx)}
                        className={`flex w-full items-baseline gap-3 rounded-2xl border px-4 py-3 text-left transition-colors ${
                          active
                            ? 'border-[#6B2D5C]/35 bg-white text-[#142b36] shadow-xs'
                            : 'border-transparent bg-white/45 text-[#4f5d59] hover:bg-white/80'
                        }`}
                      >
                        <span
                          className={`font-serif text-base font-bold tabular-nums ${
                            active ? 'text-[#6B2D5C]' : 'text-[#8d5228]'
                          }`}
                        >
                          {slice.number}.
                        </span>
                        <span className="text-xs font-semibold sm:text-sm">{slice.title}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col justify-between rounded-2xl border border-[#172d35]/10 bg-white p-5 sm:p-6">
                  <div>
                    <div className="text-xs font-semibold text-[#6B2D5C] tabular-nums">
                      Lát cắt {spotlightBook.sliceSections[activeSliceIdx]?.number}
                    </div>
                    <h5 className="mt-1 font-serif text-xl font-semibold text-[#142b36]">
                      {spotlightBook.sliceSections[activeSliceIdx]?.title}
                    </h5>
                    <p className="mt-3 text-sm leading-[1.75] text-[#32423f]">
                      {spotlightBook.sliceSections[activeSliceIdx]?.body}
                    </p>
                  </div>

                  {spotlightBook.reflectionQuestions && spotlightBook.reflectionQuestions.length > 0 && (
                    <div className="mt-5 border-t border-[#172d35]/10 pt-4">
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#8d5228]">
                        <Sparkles className="h-3.5 w-3.5" />
                        Gợi mở từ trang sách
                      </div>
                      <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#4f5d59]">
                        {spotlightBook.reflectionQuestions.map((q) => (
                          <li key={q} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#6B2D5C]" />
                            <span>{q}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {spotlightBook.practicalJourneyNote && (
                <div className="mt-4 flex flex-col justify-between gap-4 rounded-2xl border border-[#172d35]/10 bg-[#f4efe3] px-5 py-4 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-3.5">
                    <div className="hidden shrink-0 rounded-xl border border-[#172d35]/15 bg-white p-1.5 sm:block">
                      <QRCodeSVG
                        value={`https://thuvienntt.hue.edu.vn/tram-doc/${spotlightBook.libCode}`}
                        size={54}
                        fgColor="#142b36"
                        bgColor="#ffffff"
                      />
                    </div>
                    <div className="max-w-2xl text-xs leading-relaxed text-[#384845]">
                      <strong className="text-[#142b36]">Từ trang sách đến hành trình thực: </strong>
                      {spotlightBook.practicalJourneyNote}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenCritical(spotlightBook)}
                    className="shrink-0 rounded-full bg-[#6B2D5C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#532047] whitespace-nowrap"
                  >
                    Sang Trạm 2 · Đọc phản biện
                  </button>
                </div>
              )}
            </div>
          )}
        </motion.div>
      )}

      {/* Search & Segmented Category Filter */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-2.5 rounded-full border border-[#172d35]/15 bg-white px-4 py-2.5 shadow-xs">
          <Search className="h-4 w-4 shrink-0 text-[#5c7068]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm tên sách, tác giả, địa danh hoặc mã NTT-HUE..."
            aria-label="Tìm kiếm tài liệu văn hóa Huế"
            className="w-full bg-transparent text-sm text-[#172d35] placeholder:text-[#7c8884] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-full bg-[#f1ede4] p-1" role="tablist" aria-label="Lọc theo chủ đề">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  active ? 'text-white' : 'text-[#4a5a56] hover:text-[#142b36]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="tramdoc-filter-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#142b36]"
                  />
                )}
                <span className="relative z-10">{f.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Archival Catalog Grid */}
      {filteredItems.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-[#172d35]/12 bg-white p-8 text-center text-sm text-[#5c7068]">
          Chưa tìm thấy tài liệu phù hợp với từ khóa "{query}". Hãy thử một từ khóa khác hoặc chọn "Tất cả tài liệu".
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <motion.article
              layout
              key={item.id}
              initial={{ opacity: 0.9, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.08 }}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#172d35]/12 bg-white shadow-xs"
            >
              <div>
                <div
                  className="relative flex h-40 flex-col justify-between p-5 text-[#f6f0e4]"
                  style={{ backgroundColor: item.coverTone }}
                >
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#e8cf9b]">
                    <span>{item.libCode}</span>
                    <span className="tabular-nums">
                      Còn {item.availableCopies}/{item.totalCopies} cuốn
                    </span>
                  </div>
                  <div>
                    <div className="font-serif text-2xl font-semibold leading-tight">
                      {item.shortName}
                    </div>
                    {item.subtitle && (
                      <div className="mt-1 text-[11px] text-[#f4e7d0]/90">
                        {item.subtitle}
                      </div>
                    )}
                  </div>
                </div>

                <div className="p-5">
                  <div className="text-xs font-medium text-[#9c5947]">
                    {item.categoryLabel} <span aria-hidden="true">·</span>{' '}
                    <span className="text-[#5c7068]">{item.author}</span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-lg font-semibold leading-snug text-[#142b36]">
                    {item.bookTitle}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#4f5d59]">
                    {item.shortDesc}
                  </p>
                  <div className="mt-3 border-t border-[#172d35]/10 pt-2.5 text-[11px] text-[#5c7068]">
                    Vị trí thư viện: <strong className="text-[#172d35]">{item.shelfLocation}</strong>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1.5 border-t border-[#172d35]/10 bg-[#faf8f4] p-3.5">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onOpenBook(item, 'read')}
                  className="inline-flex items-center justify-center gap-1 rounded-full bg-[#142b36] px-3 py-2 text-xs font-semibold text-white hover:bg-[#234554] whitespace-nowrap"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Đọc thử
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onOpenBook(item, '3d')}
                  className="inline-flex items-center justify-center gap-1 rounded-full bg-[#8d5228] px-3 py-2 text-xs font-semibold text-white hover:bg-[#73411e] whitespace-nowrap"
                >
                  <Box className="h-3.5 w-3.5" />
                  Bản 3D
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onOpenBook(item, 'borrow')}
                  className="inline-flex items-center justify-center gap-1 rounded-full bg-[#700000] px-3 py-2 text-xs font-semibold text-white hover:bg-[#520000] whitespace-nowrap"
                >
                  <Ticket className="h-3.5 w-3.5" />
                  Mượn sách
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onOpenCritical(item)}
                  className="inline-flex items-center justify-center gap-1 rounded-full border border-[#172d35]/15 bg-white px-3 py-2 text-xs font-medium text-[#172d35] hover:bg-[#ebe6df] whitespace-nowrap"
                >
                  <MessageSquareQuote className="h-3.5 w-3.5" />
                  Phản biện
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>
      )}
      {/* Interactive Ring-Bound Pocket Flipbook & Canva Integration */}
      <TramDocPocketFlipbook
        selectedBookId={spotlightBook?.id ?? HERITAGE_ITEMS[0]?.id ?? ''}
        onSelectBookId={(id) => {
          setSpotlightBookId(id);
          setActiveSliceIdx(0);
          setShowFullIntro(false);
        }}
        onNotify={onNotify}
        isPrintActive={printTarget === 'pocket'}
        onRequestPrint={() => setPrintTarget('pocket')}
      />

      {/* Interactive Tri-Fold Brochure & Canva Export Studio */}
      <TramDocBrochureStudio
        selectedBookId={spotlightBook?.id ?? HERITAGE_ITEMS[0]?.id ?? ''}
        onSelectBookId={(id) => {
          setSpotlightBookId(id);
          setActiveSliceIdx(0);
          setShowFullIntro(false);
        }}
        onNotify={onNotify}
        isPrintActive={printTarget === 'brochure'}
        onRequestPrint={() => setPrintTarget('brochure')}
      />
    </section>
  );
}
