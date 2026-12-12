import { useState, type FormEvent } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  MapPin,
  CheckCircle2,
  MessageSquareQuote,
  BookOpen,
  Ticket,
  ArrowRight,
  Box,
} from 'lucide-react';
import type { HeritageItem } from '../data/heritageData';
import { Book3DViewer } from './Book3DViewer';

interface BookReaderO2OModalProps {
  item: HeritageItem | null;
  activeTab: 'read' | '3d' | 'borrow';
  onTabChange: (tab: 'read' | '3d' | 'borrow') => void;
  onClose: () => void;
  onBorrowSuccess: () => void;
  onOpenCritical: (item: HeritageItem) => void;
  onNotify: (msg: string) => void;
}

export function BookReaderO2OModal({
  item,
  activeTab,
  onTabChange,
  onClose,
  onBorrowSuccess,
  onOpenCritical,
  onNotify,
}: BookReaderO2OModalProps) {
  const [studentName, setStudentName] = useState('');
  const [className, setClassName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [borrowConfirmed, setBorrowConfirmed] = useState<{
    id: string;
    shelfLocation: string;
    libCode: string;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleClose = () => {
    setBorrowConfirmed(null);
    setErrorMsg('');
    onClose();
  };

  const handleBorrowSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!item) return;
    setErrorMsg('');
    if (!studentName.trim() || !className.trim()) {
      setErrorMsg('Vui lòng nhập đầy đủ họ tên và lớp của bạn.');
      return;
    }

    setSubmitting(true);
    try {
      const resp = await fetch('/api/borrows', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentName: studentName.trim(),
          className: className.trim(),
          bookId: item.id,
          bookTitle: item.bookTitle,
          libCode: item.libCode,
          shelfLocation: item.shelfLocation,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setErrorMsg(data.error || 'Không thể tạo phiếu mượn sách.');
        return;
      }
      setBorrowConfirmed({
        id: data.borrow.id,
        shelfLocation: item.shelfLocation,
        libCode: item.libCode,
      });
      setStudentName('');
      setClassName('');
      onBorrowSuccess();
      onNotify(`Đã ghi nhận phiếu đặt mượn sách ${item.libCode} tại thư viện NTT!`);
    } catch {
      setErrorMsg('Lỗi kết nối máy chủ khi gửi phiếu mượn sách.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#09181e]/85 p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="book-reader-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              handleClose();
            }
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 330, damping: 28 }}
            className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-[#172d35]/20 bg-[#fbf9f5] text-[#172d35] shadow-2xl"
          >
            {/* MODAL HEADER + TWO SEPARATE SECTION TABS */}
            <div className="border-b border-[#172d35]/12 bg-white/80 px-6 pt-6 pb-4 sm:px-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-[#9c5947]">
                    {activeTab === 'read'
                      ? 'Mục 01 · Màng lọc thông tin — Đọc thử Chương 1'
                      : activeTab === '3d'
                        ? 'Mục 02 · Phiên bản Sách 3D — Xoay 360° quan sát bìa & gáy sách'
                        : 'Mục 03 · Chuyển đổi O2O — Phiếu mượn sách giấy'}
                  </div>
                  <h2
                    id="book-reader-title"
                    className="mt-1.5 font-serif text-2xl font-semibold text-[#142b36] sm:text-3xl"
                  >
                    {item.bookTitle}
                  </h2>
                  <p className="mt-1 text-xs text-[#5c7068]">
                    Tác giả: {item.author} · {item.publisher} · Mã sách:{' '}
                    <span className="font-mono font-semibold text-[#142b36]">{item.libCode}</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Đóng cửa sổ"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#172d35]/15 text-[#172d35] hover:bg-[#ebe6df]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Segmented Tab Bar separating Đọc thử, Phiên bản 3D & Mượn sách */}
              <div
                role="tablist"
                aria-label="Chọn mục Đọc thử, Phiên bản 3D hoặc Mượn sách"
                className="mt-4 inline-flex flex-wrap gap-1 rounded-full bg-[#f1ede4] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'read'}
                  onClick={() => onTabChange('read')}
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    activeTab === 'read' ? 'text-white' : 'text-[#4a5a56] hover:text-[#142b36]'
                  }`}
                >
                  {activeTab === 'read' && (
                    <motion.span
                      layoutId="book-modal-tab-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#142b36]"
                    />
                  )}
                  <BookOpen className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">Đọc thử Chương 1</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === '3d'}
                  onClick={() => onTabChange('3d')}
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    activeTab === '3d' ? 'text-white' : 'text-[#4a5a56] hover:text-[#142b36]'
                  }`}
                >
                  {activeTab === '3d' && (
                    <motion.span
                      layoutId="book-modal-tab-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#8d5228]"
                    />
                  )}
                  <Box className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">Phiên bản 3D</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'borrow'}
                  onClick={() => onTabChange('borrow')}
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    activeTab === 'borrow' ? 'text-white' : 'text-[#4a5a56] hover:text-[#142b36]'
                  }`}
                >
                  {activeTab === 'borrow' && (
                    <motion.span
                      layoutId="book-modal-tab-pill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#700000]"
                    />
                  )}
                  <Ticket className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">Mượn sách giấy</span>
                </button>
              </div>
            </div>

            {/* BODY: Separate View for Đọc thử vs Mượn sách */}
            <AnimatePresence mode="wait">
              {activeTab === 'read' ? (
                <motion.div
                  key="tab-read"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="p-6 sm:p-8"
                >
                  <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
                    <div className="space-y-6">
                      <div className="max-w-prose whitespace-pre-line text-sm leading-[1.85] text-[#293a37]">
                        {item.chapter1Excerpt}
                      </div>

                      {item.sliceSections && item.sliceSections.length > 0 && (
                        <div className="space-y-4 border-t border-[#172d35]/12 pt-5">
                          <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#6B2D5C]">
                            {item.sliceHeading ?? `Những lát cắt về ${item.shortName}`}
                          </div>
                          {item.sliceSections.map((slice) => (
                            <div
                              key={slice.number}
                              className="rounded-2xl border border-[#172d35]/10 bg-white/80 p-4"
                            >
                              <h4 className="font-serif text-base font-semibold text-[#142b36]">
                                <span className="mr-2 font-mono text-xs text-[#6B2D5C]">
                                  {slice.number}.
                                </span>
                                {slice.title}
                              </h4>
                              <p className="mt-1.5 text-xs leading-[1.75] text-[#384845]">
                                {slice.body}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {item.reflectionQuestions && item.reflectionQuestions.length > 0 && (
                        <div className="rounded-2xl border border-[#b78c50]/30 bg-[#faf4e4] p-4">
                          <div className="text-xs font-bold uppercase tracking-wider text-[#8d5228]">
                            Gợi mở từ trang sách
                          </div>
                          <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#384845]">
                            {item.reflectionQuestions.map((q) => (
                              <li key={q} className="flex items-start gap-2">
                                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#8d5228]" />
                                <span>{q}</span>
                              </li>
                            ))}
                          </ul>
                          {item.practicalJourneyNote && (
                            <p className="mt-3 border-t border-[#b78c50]/25 pt-3 text-xs leading-relaxed text-[#293a37]">
                              <strong>Từ trang sách đến hành trình thực: </strong>
                              {item.practicalJourneyNote}
                            </p>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Interdisciplinary Prompt Bridge & Navigation Actions */}
                    <div className="flex flex-col justify-between rounded-2xl border border-[#172d35]/12 bg-[#f4efe4] p-5">
                      <div>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9c5947]">
                          Gợi mở chuyển tiếp sang Trạm Ngẫm
                        </div>
                        <p className="mt-2 text-xs leading-relaxed text-[#384845]">
                          {item.criticalPrompt}
                        </p>
                      </div>

                      <div className="mt-5 flex flex-col gap-2">
                        <button
                          type="button"
                          onClick={() => onTabChange('3d')}
                          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#8d5228] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#73411e]"
                        >
                          <Box className="h-3.5 w-3.5" />
                          Xem ấn bản sách 3D
                        </button>
                        <button
                          type="button"
                          onClick={() => onTabChange('borrow')}
                          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#700000] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#520000]"
                        >
                          <Ticket className="h-3.5 w-3.5" />
                          Đặt mượn sách giấy tại thư viện
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            handleClose();
                            onOpenCritical(item);
                          }}
                          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#142b36] px-4 py-2 text-xs font-semibold text-white hover:bg-[#234554]"
                        >
                          <MessageSquareQuote className="h-3.5 w-3.5" />
                          Mở Phiếu Đọc Phản Biện
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ) : activeTab === '3d' ? (
                <motion.div
                  key="tab-3d"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="p-5 sm:p-7"
                >
                  <Book3DViewer item={item} />

                  <div className="mt-4 flex flex-col justify-between gap-3 rounded-2xl border border-[#172d35]/12 bg-[#f4efe4] px-4 py-3.5 sm:flex-row sm:items-center">
                    <div className="text-xs text-[#384845]">
                      <span className="font-semibold text-[#142b36]">Vị trí thư viện:</span>{' '}
                      {item.shelfLocation}
                      {item.book3d?.editionNote && (
                        <>
                          <span className="mx-1.5 text-[#9c5947]" aria-hidden="true">
                            ·
                          </span>
                          <span>{item.book3d.editionNote}</span>
                        </>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => onTabChange('read')}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#172d35]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#142b36] hover:bg-[#ebe5d8] whitespace-nowrap"
                      >
                        <BookOpen className="h-3.5 w-3.5" />
                        Đọc thử Chương 1
                      </button>
                      <button
                        type="button"
                        onClick={() => onTabChange('borrow')}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#700000] px-4 py-2 text-xs font-semibold text-white hover:bg-[#520000] whitespace-nowrap"
                      >
                        <Ticket className="h-3.5 w-3.5" />
                        Đặt mượn sách giấy
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="tab-borrow"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="bg-[#f4efe4] p-4 sm:p-6"
                >
                  <div
                    className="relative overflow-hidden shadow-lg"
                    style={{
                      backgroundColor: '#F9A43E',
                      backgroundImage: "url('/assets/ticket-pattern-tile.png')",
                      backgroundRepeat: 'repeat',
                      backgroundSize: '70px 65px',
                    }}
                  >
                    {/* Ticket Content Grid: Main Form + Áo Dài Figure | Square-Dotted Divider | Right Book Code Stub */}
                    <div className="relative z-10 grid md:grid-cols-[1fr_7px_220px]">
                      {/* LEFT BODY: Title, Subtitle, Form Inputs, Submit Pill & Watercolor Áo Dài Student */}
                      <div className="relative px-5 pt-4 pb-5 sm:px-7 sm:pt-5 sm:pb-5">
                        <div className="text-center md:pr-2">
                          <h3
                            className="inline-block text-[32px] font-extrabold leading-[1.12] tracking-wide text-[#FFB63D] sm:text-[42px] md:text-[46px] lg:text-[54px]"
                            style={{
                              fontFamily: '"Grenze Gotisch", "Playfair Display", serif',
                              transform: 'skewX(-10deg)',
                              WebkitTextStroke: '3.5px #CB0804',
                              paintOrder: 'stroke fill',
                            }}
                          >
                            Phiếu đặt mượn sách giấy
                          </h3>
                          <p
                            className="mt-1.5 text-left text-[12px] font-bold leading-snug text-[#CB0804] sm:text-[14px]"
                            style={{ fontFamily: '"Merriweather", "Playfair Display", serif' }}
                          >
                            Đăng ký giữ sách để xuống Thư viện THPT Nguyễn Trường Tộ nhận bản in đầy đủ.
                          </p>
                        </div>

                        <div className="relative mt-4 grid items-end gap-4 sm:grid-cols-[1.55fr_0.75fr]">
                          {borrowConfirmed ? (
                            <div className="rounded-xl border-2 border-[#700000]/30 bg-white/95 p-4 text-xs text-[#19473b] shadow-sm">
                              <div className="flex items-center gap-2 font-bold text-[#14532d]">
                                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#15803d]" />
                                Đã xác nhận phiếu giữ sách O2O!
                              </div>
                              <p className="mt-2 leading-relaxed text-[#38231c]">
                                Mã phiếu: <strong className="font-mono">{borrowConfirmed.id}</strong>
                                <br />
                                Mã số sách:{' '}
                                <strong className="font-mono text-[#700000]">{borrowConfirmed.libCode}</strong>
                                <br />
                                Vị trí nhận: <strong>{borrowConfirmed.shelfLocation}</strong>
                              </p>
                              <button
                                type="button"
                                onClick={() => setBorrowConfirmed(null)}
                                className="mt-3 rounded-full bg-[#700000] px-5 py-2 text-[11px] font-bold text-white hover:bg-[#520000]"
                              >
                                Đăng ký thêm lượt khác
                              </button>
                            </div>
                          ) : (
                            <form onSubmit={handleBorrowSubmit} className="space-y-2.5 pb-1">
                              <div>
                                <label
                                  htmlFor="borrow-name"
                                  className="block text-[15px] font-black text-[#700000] sm:text-[17px]"
                                  style={{ fontFamily: '"Merriweather", "Playfair Display", serif' }}
                                >
                                  Họ và tên học sinh
                                </label>
                                <input
                                  id="borrow-name"
                                  type="text"
                                  value={studentName}
                                  onChange={(e) => setStudentName(e.target.value)}
                                  placeholder="VD: Nguyễn Quỳnh Anh"
                                  className="mt-1 h-11 w-full rounded-none border-0 bg-white px-3.5 text-sm font-medium text-[#172d35] placeholder:text-[#a1a8a4] focus:outline-2 focus:outline-[#700000]"
                                />
                              </div>

                              <div>
                                <label
                                  htmlFor="borrow-class"
                                  className="block text-[15px] font-black text-[#700000] sm:text-[17px]"
                                  style={{ fontFamily: '"Merriweather", "Playfair Display", serif' }}
                                >
                                  Lớp
                                </label>
                                <input
                                  id="borrow-class"
                                  type="text"
                                  value={className}
                                  onChange={(e) => setClassName(e.target.value)}
                                  placeholder="VD: 10A9"
                                  className="mt-1 h-11 w-full rounded-none border-0 bg-white px-3.5 text-sm font-medium text-[#172d35] placeholder:text-[#a1a8a4] focus:outline-2 focus:outline-[#700000]"
                                />
                              </div>

                              {errorMsg && (
                                <p className="bg-white/95 px-2.5 py-1 text-xs font-semibold text-[#700000]" role="alert">
                                  {errorMsg}
                                </p>
                              )}

                              <div className="flex justify-center pt-1.5 sm:justify-end sm:pr-6">
                                <motion.button
                                  type="submit"
                                  whileHover={{ scale: 1.02 }}
                                  whileTap={{ scale: 0.96 }}
                                  disabled={submitting}
                                  className="rounded-full bg-[#700000] px-7 py-3 text-[13px] font-bold text-white shadow-sm transition-colors hover:bg-[#520000] disabled:opacity-60 sm:text-[14px]"
                                  style={{ fontFamily: '"Merriweather", "Playfair Display", serif' }}
                                >
                                  {submitting ? 'Đang ghi nhận...' : 'Xác nhận mượn sách'}
                                </motion.button>
                              </div>
                            </form>
                          )}

                          {/* Watercolor Student in Red Áo Dài (extracted directly from demo) */}
                          <div className="hidden sm:flex items-end justify-center self-end -mb-5">
                            <img
                              src="/assets/ticket-student.png"
                              alt="Minh họa nữ sinh Huế mặc áo dài đỏ"
                              referrerPolicy="no-referrer"
                              className="h-[245px] w-auto select-none object-contain object-bottom drop-shadow-[0_2px_4px_rgba(112,0,0,0.12)]"
                            />
                          </div>
                        </div>
                      </div>

                      {/* SQUARE-DOTTED VERTICAL DIVIDER (exact #B76E22 7px dashes from demo) */}
                      <div
                        aria-hidden="true"
                        className="hidden md:block my-4 w-[7px]"
                        style={{
                          backgroundImage:
                            'repeating-linear-gradient(to bottom, #B76E22 0 7px, transparent 7px 14px)',
                        }}
                      />

                      {/* RIGHT STUB: Phần nhỏ chừa riêng cho Mã số sách + Semicircular Notch Cutout */}
                      <div className="relative flex flex-col items-center justify-between border-t-[6px] border-dashed border-[#B76E22] px-4 py-5 text-center md:border-t-0 md:pl-3 md:pr-[56px]">
                        {/* Ticket Semicircle Notch Cutout on Far Right Edge matching demo */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute right-0 top-1/2 hidden h-[108px] w-[54px] -translate-y-1/2 rounded-l-full bg-[#f4efe4] md:block"
                        />

                        <div className="relative z-10 w-full">
                          <div
                            className="text-[11px] font-black uppercase tracking-[0.14em] text-[#700000]"
                            style={{ fontFamily: '"Merriweather", "Playfair Display", serif' }}
                          >
                            Mã số sách
                          </div>
                          <div className="mt-1.5 bg-white px-2 py-1.5 font-mono text-[13px] font-bold text-[#700000] shadow-xs">
                            {item.libCode}
                          </div>

                          <div className="mt-3 flex items-start justify-center gap-1 text-[11px] font-bold leading-snug text-[#700000]">
                            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#700000]" />
                            <span>{item.shelfLocation}</span>
                          </div>

                          <div className="mt-1.5 text-[11px] font-bold text-[#700000] tabular-nums">
                            Còn {item.availableCopies}/{item.totalCopies} bản giấy
                          </div>
                        </div>

                        <div className="relative z-10 mt-3 bg-white p-1.5 shadow-xs">
                          <QRCodeSVG
                            value={`${window.location.origin}/?book=${item.id}&code=${item.libCode}#ban-do-gps`}
                            size={66}
                            fgColor="#142b36"
                            bgColor="#ffffff"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
