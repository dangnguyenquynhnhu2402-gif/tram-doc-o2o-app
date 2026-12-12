import { useMemo, useState } from 'react';
import { Search, BookOpen, MessageSquareQuote, Ticket, Box } from 'lucide-react';
import { motion } from 'motion/react';
import { HERITAGE_ITEMS, type HeritageItem, type ResourceCategory } from '../data/heritageData';
import { Book3DViewer } from './Book3DViewer';

interface TramDocLibraryProps {
  onOpenBook: (item: HeritageItem, tab?: 'read' | '3d' | 'borrow') => void;
  onOpenCritical: (item: HeritageItem) => void;
}

const FILTERS: Array<{ id: 'all' | ResourceCategory; label: string }> = [
  { id: 'all', label: 'Tất cả tài liệu' },
  { id: 'di-tich', label: 'Di tích' },
  { id: 'danh-nhan', label: 'Danh nhân' },
  { id: 'van-hoa', label: 'Văn hóa & Làng nghề' },
];

export function TramDocLibrary({
  onOpenBook,
  onOpenCritical,
}: TramDocLibraryProps) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | ResourceCategory>('all');

  const featured3dBook = useMemo(
    () => HERITAGE_ITEMS.find((item) => Boolean(item.book3d)),
    []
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
    <section id="tram-doc" className="mx-auto max-w-[1200px] px-5 py-16 lg:px-7 lg:py-20">
      <motion.div
        initial={{ opacity: 0.9, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ type: 'spring', stiffness: 220, damping: 28 }}
        className="flex flex-col justify-between gap-4 border-b border-[#172d35]/12 pb-6 md:flex-row md:items-end"
      >
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-[#EBF2F5] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#143B4D]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#143B4D]" />
            Trạm 01 · Trạm Đọc — Sắc Lam Pháp Lam
          </span>
          <h2 className="mt-2.5 font-serif text-3xl font-semibold tracking-tight text-[#142b36] sm:text-4xl text-balance">
            Những câu chuyện làm nên Huế.
          </h2>
        </div>
        <p className="max-w-md text-sm text-[#4f5d59]">
          Mỗi đầu sách cung cấp phiên bản xem 3D, trích đoạn chương đầu đọc thử, vị trí kệ tại thư
          viện trường và mã QR định vị trên bản đồ để thúc đẩy hành vi đọc sách giấy.
        </p>
      </motion.div>

      {/* Featured Interactive 3D Book Showcase (no flat 3-photo collage) */}
      {featured3dBook && (
        <motion.div
          initial={{ opacity: 0.92, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ type: 'spring', stiffness: 220, damping: 26 }}
          className="mt-7 overflow-hidden rounded-3xl border border-[#b78c50]/45 bg-[#faf5e8] p-5 shadow-xs sm:p-7"
        >
          <div className="grid items-center gap-6 lg:grid-cols-[1.08fr_0.92fr]">
            <Book3DViewer item={featured3dBook} compact />

            <div>
              <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8d5228]">
                Ấn bản sách 3D thực tế · {featured3dBook.libCode}
              </div>
              <h3 className="mt-1.5 font-serif text-2xl font-semibold text-[#142b36] sm:text-3xl">
                {featured3dBook.bookTitle}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#5c4b3b]">
                {featured3dBook.author} · {featured3dBook.publisher}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#384845]">
                {featured3dBook.shortDesc}
              </p>
              <div className="mt-3 rounded-xl border border-[#172d35]/10 bg-white/80 px-3.5 py-2.5 text-xs text-[#4f5d59]">
                Vị trí kệ: <strong className="text-[#142b36]">{featured3dBook.shelfLocation}</strong>
                <span className="mx-1.5" aria-hidden="true">·</span>
                Còn <strong className="text-[#142b36] tabular-nums">{featured3dBook.availableCopies}/{featured3dBook.totalCopies}</strong> cuốn
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onOpenBook(featured3dBook, '3d')}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#8d5228] px-4 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-[#73411e]"
                >
                  <Box className="h-3.5 w-3.5" />
                  Mở rộng sách 3D
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onOpenBook(featured3dBook, 'read')}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#142b36] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#234554]"
                >
                  <BookOpen className="h-3.5 w-3.5" />
                  Đọc thử Chương 1
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onOpenBook(featured3dBook, 'borrow')}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#700000] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#520000]"
                >
                  <Ticket className="h-3.5 w-3.5" />
                  Mượn sách giấy
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onOpenCritical(featured3dBook)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#172d35]/20 bg-white px-4 py-2.5 text-xs font-medium text-[#172d35] hover:bg-[#f1ede4]"
                >
                  <MessageSquareQuote className="h-3.5 w-3.5" />
                  Phản biện
                </motion.button>
              </div>
            </div>
          </div>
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
                {/* Clean Archival Typographic Cover (no pasted extra book photos) */}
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
                  className="inline-flex items-center justify-center gap-1 rounded-full border border-[#172d35]/20 bg-white px-3 py-2 text-xs font-medium text-[#172d35] hover:bg-[#f1ede4] whitespace-nowrap"
                >
                  <MessageSquareQuote className="h-3.5 w-3.5" />
                  Phản biện
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </section>
  );
}
