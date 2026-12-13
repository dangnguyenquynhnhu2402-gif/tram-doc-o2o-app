import { useRef, useState } from 'react';
import { Menu, X, MapPin } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { smoothScrollTo } from '../utils/smoothScroll';
import { FIGMA_GENTLE, FIGMA_QUICK } from '../utils/figmaMotion';

interface HeroSectionProps {
  onJumpToTramDoc: () => void;
  onJumpToMap: () => void;
}

const NAV_LINKS = [
  { href: '#tram-doc', label: 'Trạm Đọc' },
  { href: '#ban-do-gps', label: 'Bản đồ Huế' },
  { href: '#tram-ngam', label: 'Trạm Ngẫm' },
  { href: '#tram-hanh', label: 'Trạm Hành' },
];

export function HeroSection({
  onJumpToTramDoc,
  onJumpToMap,
}: HeroSectionProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const heroRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.09]);
  const centerOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);
  const centerY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <section id="home" className="bg-[#fcf7e6] px-3 pt-3 pb-6 sm:px-6 sm:pt-5 sm:pb-10">
      <div className="mx-auto max-w-[1320px]">
        {/* Main Rounded Hero Frame matching the Trường THPT Nguyễn Trường Tộ Demo */}
        <div
          ref={heroRef}
          className="relative min-h-[480px] h-[calc(100vh-44px)] max-h-[760px] w-full overflow-hidden rounded-[26px] sm:min-h-[560px] sm:rounded-[40px] bg-[#142d3b] shadow-[0_24px_60px_rgba(92,46,16,0.16)]"
        >
          {/* Smooth Scroll-Linked Parallax School Gate Photo */}
          <motion.img
            src="/assets/hero-ntt-gate.jpg"
            alt="Cổng Trường THPT Nguyễn Trường Tộ, Thành phố Huế"
            referrerPolicy="no-referrer"
            style={{ y: imageY, scale: imageScale }}
            className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
          />

          {/* Subtle Top & Bottom Scrims keeping the gate crystal clear */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0d1f2d]/32 via-transparent to-[#181210]/58"
          />

          {/* Top Floating Dual-Pill Navigation matching exact demo proportions */}
          <motion.header
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={FIGMA_GENTLE}
            className="relative z-30 flex items-center justify-between gap-3 px-4 pt-4 sm:gap-5 sm:px-7 sm:pt-6"
          >
            <div className="flex flex-1 items-center justify-between gap-6 rounded-full border-[2px] border-white/85 bg-[#102433]/24 px-5 py-2.5 backdrop-blur-[3px] sm:px-7 sm:py-3">
              <a
                href="#home"
                onClick={(e) => {
                  e.preventDefault();
                  smoothScrollTo('#home');
                }}
             className="flex items-center gap-2.5 font-serif text-base font-bold tracking-tight text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)] whitespace-nowrap"
>
  <img src="/logo.png" alt="Logo Trạm Đọc O2O" className="h-8 w-8 rounded-full object-cover" />
  <span>Thư viện mở NTT</span>
</a>

              <nav className="hidden lg:flex items-center gap-7" aria-label="Điều hướng chính">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      smoothScrollTo(link.href);
                    }}
                    className="text-[13px] font-semibold text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.65)] transition-colors hover:text-[#FFD99B] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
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
                className="grid h-9 w-9 place-items-center rounded-full text-white hover:bg-white/15 lg:hidden"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </motion.button>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 400, damping: 28 }}
              onClick={onJumpToMap}
              className="hidden sm:inline-flex items-center gap-2 rounded-full border-[2px] border-white/85 bg-[#102433]/24 px-6 py-3 text-[13px] font-semibold text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.6)] backdrop-blur-[3px] transition-colors hover:border-[#FFD99B] hover:bg-[#FFD99B] hover:text-[#700000] whitespace-nowrap shrink-0"
            >
              <MapPin className="h-4 w-4" />
              Bản đồ Huế
            </motion.button>
          </motion.header>

          {/* Animated Mobile Menu Drawer */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -12, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                className="relative z-30 mx-4 mt-3 rounded-3xl border border-[#FFD99B]/45 bg-[#142b38]/95 p-4 text-white backdrop-blur-md lg:hidden"
              >
                <nav className="flex flex-col gap-2" aria-label="Điều hướng di động">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        setMobileOpen(false);
                        smoothScrollTo(link.href);
                      }}
                      className="flex min-h-[44px] items-center rounded-xl px-3.5 py-2.5 text-sm font-medium hover:bg-white/10"
                    >
                      {link.label}
                    </a>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onJumpToMap();
                    }}
                    className="mt-1 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#F1D7F9] px-4 py-2.5 text-xs font-bold text-[#473E32]"
                  >
                    <MapPin className="h-4 w-4" />
                    Bản đồ GPS Di sản Huế
                  </button>
                </nav>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Centered Cover Title Stack matching demo with enhanced contrast & 3D prominence */}
          <motion.div
            style={{ opacity: centerOpacity, y: centerY }}
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 24, delay: 0.04 }}
            className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-4 pt-4 sm:pt-8 text-center"
          >
            <div className="relative flex flex-col items-center">
              {/* Soft radial contrast halo behind the lettering so text pops against bright gate pillars */}
              <div
                aria-hidden="true"
                className="absolute -inset-x-14 -inset-y-6 rounded-full blur-2xl"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(12, 24, 34, 0.58) 0%, rgba(12, 24, 34, 0.28) 52%, transparent 78%)',
                }}
              />

              <p
                className="relative text-sm font-bold tracking-[0.04em] text-[#FFF4D6] sm:text-xl md:text-2xl"
                style={{
                  fontFamily: '"Plus Jakarta Sans", sans-serif',
                  textShadow:
                    '0 2px 10px rgba(8, 16, 24, 0.95), 0 4px 20px rgba(8, 16, 24, 0.75)',
                }}
              >
                Thư viện mở NTT - Chạm vào Huế
              </p>

              <h1
                className="relative mt-1.5 select-none uppercase leading-[1.06] tracking-[0.03em] font-black text-white text-[clamp(2.15rem,7.2vw,5.4rem)] text-balance"
                style={{
                  fontFamily: '"Plus Jakarta Sans", sans-serif',
                  WebkitTextStroke: '3px rgba(15, 29, 39, 0.78)',
                  paintOrder: 'stroke fill',
                  textShadow:
                    '0 4px 0 rgba(141, 35, 21, 0.62), 0 10px 28px rgba(8, 16, 24, 0.88), 0 0 36px rgba(255, 224, 154, 0.45)',
                }}
              >
                TRẠM ĐỌC O2O
              </h1>
            </div>
          </motion.div>

          {/* Bottom-Center Focal Action Pill (#F1D7F9 + #473E32) & Caption matching demo */}
          <motion.div
            style={{ opacity: centerOpacity, y: centerY }}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ ...FIGMA_GENTLE, delay: 0.14 }}
            className="absolute inset-x-0 bottom-5 z-20 flex flex-col items-center px-4 text-center sm:bottom-7"
          >
            <motion.button
              type="button"
              whileHover={{ y: -3, scale: 1.03, boxShadow: '0 20px 44px rgba(241, 215, 249, 0.42)' }}
              whileTap={{ scale: 0.95 }}
              transition={FIGMA_QUICK}
              onClick={onJumpToTramDoc}
              className="rounded-full bg-[#F1D7F9] px-9 py-2 tracking-[0.02em] font-black text-[#473E32] shadow-[0_14px_34px_rgba(12,24,30,0.38)] hover:bg-[#f8e8fd] sm:px-12 sm:py-2.5 text-3xl sm:text-[42px] whitespace-nowrap"
              style={{ fontFamily: '"Big Shoulders Display", "Plus Jakarta Sans", sans-serif' }}
            >
              Bắt đầu khám phá
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={onJumpToTramDoc}
              className="mt-2 text-sm font-semibold text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)] transition-opacity hover:opacity-85 sm:text-base"
            >
              Chạm vào đây để khám phá trạm đọc
            </motion.button>
          </motion.div>
        </div>

        {/* Warm Huế Silk Editorial Sub-Bar below Hero Frame */}
        <div className="mt-5 flex flex-col items-start justify-between gap-4 px-2 sm:flex-row sm:items-center">
          <div className="text-xs leading-relaxed text-[#5e3b24] sm:text-sm">
            <strong className="font-semibold text-[#8D2315]">
              Thư viện kết nối Thực – Ảo (O2O) &amp; Đọc phản biện
            </strong>
            <span className="mx-2 text-[#C75816]" aria-hidden="true">
              ·
            </span>
            <span>Trường THPT Nguyễn Trường Tộ, Thành phố Huế · Dự án KHKT 2026–2027</span>
          </div>

          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.96 }}
            onClick={onJumpToMap}
            className="rounded-full border border-[#BA833E]/60 bg-[#FFFAE6] px-4 py-2 text-xs font-semibold text-[#6B240D] shadow-xs transition-colors hover:border-[#C75816] hover:bg-[#FEEDCC] whitespace-nowrap shrink-0"
          >
            Mở Bản đồ GPS Di sản Huế →
          </motion.button>
        </div>
      </div>
    </section>
  );
}
