import { useRef, useState } from 'react';
import { ArrowDown, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { smoothScrollTo } from '../utils/smoothScroll';
import { FIGMA_GENTLE, FIGMA_QUICK } from '../utils/figmaMotion';
import { HueSkyAdventureCanvas, type HueSkyAdventureHandle } from './HueSkyAdventureCanvas';

interface HeroSectionProps {
  onJumpToTramDoc: () => void;
}

const NAV_LINKS = [
  { href: '#tram-doc', label: 'Trạm Đọc' },
  { href: '#tram-ngam', label: 'Trạm Ngẫm' },
  { href: '#tram-hanh', label: 'Trạm Hành' },
];

export function HeroSection({ onJumpToTramDoc }: HeroSectionProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const adventureRef = useRef<HueSkyAdventureHandle | null>(null);

  return (
    <section
      id="home"
      onPointerMove={(e) => adventureRef.current?.handlePointerMove(e.clientX, e.clientY)}
      className="relative min-h-[600px] h-[94vh] max-h-[860px] w-full overflow-hidden bg-[#f8df9c]"
    >
      {/* Full-Cover Animated Stork & Painterly Golden-Hour Huế Valley Scene */}
      <HueSkyAdventureCanvas ref={adventureRef} />

      {/* Subtle warm scrim on the right only so right-aligned typography pops while keeping stork & valley radiant */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            'linear-gradient(90deg, rgba(20, 43, 54, 0) 36%, rgba(18, 34, 44, 0.24) 68%, rgba(15, 29, 38, 0.56) 100%)',
        }}
      />

      {/* Soft seamless dissolve at the bottom edge directly into the continuous #fcf7e6 parchment sheet */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-28 bg-gradient-to-b from-transparent via-[#fcf7e6]/65 to-[#fcf7e6] sm:h-36"
      />

      {/* Clean Top Navigation Header integrated seamlessly onto the cover */}
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={FIGMA_GENTLE}
        className="relative z-30 mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-5 pt-5 sm:px-8 sm:pt-7"
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            smoothScrollTo('#home');
          }}
          className="inline-flex items-center gap-3 group"
        >
          <img
            src="/assets/aistudio/download_9fce78f0.webp"
            alt="Logo Trạm Đọc O2O"
            className="h-10 w-10 rounded-full border border-[#FFE5A3]/75 object-cover shadow-md transition-transform duration-300 group-hover:scale-105"
          />
          <span
            className="font-serif text-base font-bold tracking-tight text-[#2d1a0e] sm:text-lg whitespace-nowrap"
            style={{
              textShadow: '0 1px 10px rgba(255, 250, 232, 0.92)',
            }}
          >
            Thư viện mở NTT
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7" aria-label="Điều hướng chính">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                smoothScrollTo(link.href);
              }}
              className="text-sm font-semibold text-[#FFFDF4] transition-colors hover:text-[#FFE29A] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              style={{
                textShadow: '0 1px 8px rgba(15, 29, 38, 0.85)',
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <motion.button
          type="button"
          whileTap={{ scale: 0.92 }}
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
          aria-expanded={mobileOpen}
          className="grid h-11 w-11 place-items-center rounded-full bg-[#142b36]/75 text-[#FFF8E4] backdrop-blur-sm hover:bg-[#142b36] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </motion.button>
      </motion.header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            className="relative z-40 mx-4 mt-3 rounded-2xl border border-[#FFE5A3]/45 bg-[#142b36]/95 p-4 text-[#FFFBF0] shadow-xl backdrop-blur-md md:hidden"
          >
            <nav className="flex flex-col gap-1.5" aria-label="Điều hướng di động">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    smoothScrollTo(link.href);
                  }}
                  className="flex min-h-[44px] items-center rounded-xl px-4 py-2.5 text-sm font-semibold hover:bg-white/10"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Right-Aligned Cover Title & Primary CTA leaving the flying Con Cò & Huế skyline wide open */}
      <div className="pointer-events-none relative z-20 mx-auto flex h-[calc(100%-84px)] max-w-[1320px] items-center justify-end px-5 pb-14 sm:px-8 sm:pb-16">
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 24, delay: 0.35 }}
          className="pointer-events-auto flex max-w-lg flex-col items-end text-right"
        >
          <p
            className="font-serif text-sm font-semibold italic tracking-wide text-[#FFF5D6] sm:text-lg"
            style={{
              textShadow: '0 2px 12px rgba(14, 24, 32, 0.92)',
            }}
          >
            Thư viện mở NTT · Chạm vào Huế
          </p>

          <h1
            className="mt-2 select-none font-black uppercase leading-[1.03] tracking-[0.02em] text-[#FFFDF7] text-[clamp(2.4rem,6.4vw,4.9rem)] text-balance"
            style={{
              fontFamily: '"Plus Jakarta Sans", sans-serif',
              WebkitTextStroke: '2px rgba(58, 30, 14, 0.55)',
              paintOrder: 'stroke fill',
              textShadow:
                '0 4px 0 rgba(128, 42, 16, 0.52), 0 12px 28px rgba(15, 25, 34, 0.72)',
            }}
          >
            TRẠM ĐỌC O2O
          </h1>

          <p
            className="mt-3 max-w-md text-sm font-medium leading-relaxed text-[#FFF9EB] sm:text-base"
            style={{
              textShadow: '0 2px 10px rgba(12, 22, 30, 0.9)',
            }}
          >
            Hành trình khám phá văn hóa Cố đô từ trang sách giấy đến không gian số — trường THPT Nguyễn Trường Tộ.
          </p>

          <motion.button
            type="button"
            whileHover={{ y: -2, scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            transition={FIGMA_QUICK}
            onClick={onJumpToTramDoc}
            className="mt-6 inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-[#FFE8AD]/80 bg-[#8D2315] px-7 py-3 text-base font-bold text-[#FFFDF5] shadow-[0_14px_30px_rgba(24,14,8,0.38)] transition-colors hover:bg-[#A62A19] sm:px-8 sm:text-lg whitespace-nowrap"
          >
            <span>Bắt đầu khám phá</span>
            <ArrowDown className="h-4 w-4 sm:h-5 sm:w-5" />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
