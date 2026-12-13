import { useState } from 'react';
import { ArrowUpRight, BookOpen, Compass, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { smoothScrollTo } from '../utils/smoothScroll';

interface StationCardConfig {
  index: string;
  seal: string;
  roman: string;
  name: string;
  hueColorName: string;
  subtitle: string;
  theory: string;
  highlights: string[];
  target: string;
  accent: string;
  tintBg: string;
  sealBg: string;
  icon: typeof BookOpen;
}

const STATIONS: StationCardConfig[] = [
  {
    index: '01',
    roman: 'I',
    seal: 'ĐỌC',
    name: 'Trạm Đọc',
    hueColorName: 'Sắc Chàm Pháp Lam',
    subtitle: 'Màng lọc số & O2O',
    theory:
      'Mở cánh cửa chạm vào Cố đô qua màng lọc kỹ thuật số: đọc thử chương đầu, định vị các di sản trên bản đồ GPS và nhận phiếu giữ sách giấy tại thư viện trường.',
    highlights: ['Đọc thử Chương 1', 'Bản đồ GPS Huế', 'Phiếu mượn O2O'],
    target: '#tram-doc',
    accent: '#1E4352',
    tintBg: '#F6EED8',
    sealBg: '#EADFC2',
    icon: BookOpen,
  },
  {
    index: '02',
    roman: 'II',
    seal: 'NGẪM',
    name: 'Trạm Ngẫm',
    hueColorName: 'Sắc Son Hoàng Thành',
    subtitle: 'Phản biện liên môn',
    theory:
      'Đi sâu vào mạch nguồn văn hóa bằng Khung Đọc phản biện 3 bước: Chắt lọc tinh hoa → Lăng kính Kinh tế & Pháp luật → Kết nối thực tiễn Huế để đối thoại độc lập với trang sách.',
    highlights: ['Khung 3 bước', 'Kinh tế & Pháp luật', 'Rubric AI gợi mở'],
    target: '#tram-ngam',
    accent: '#8D2315',
    tintBg: '#F9EBD2',
    sealBg: '#F1D9BC',
    icon: Compass,
  },
  {
    index: '03',
    roman: 'III',
    seal: 'HÀNH',
    name: 'Trạm Hành',
    hueColorName: 'Sắc Tím Trầm Cố Đô',
    subtitle: 'Đồng kiến tạo số',
    theory:
      'Kết tinh suy ngẫm thành sản phẩm sáng tạo mang dấu ấn thế hệ trẻ Nguyễn Trường Tộ: vẽ Sơ đồ tư duy liên môn và thu âm Podcast “Chuyện Cố đô” lan tỏa cộng đồng.',
    highlights: ['Sơ đồ tư duy', 'Podcast Chuyện Cố đô', 'Kho tri thức NTT'],
    target: '#tram-hanh',
    accent: '#5B2C49',
    tintBg: '#F6EAD5',
    sealBg: '#EBD7CE',
    icon: Sparkles,
  },
];

function HueCornerOrnament({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 48 48"
      className={`pointer-events-none h-9 w-9 text-[#C75816]/45 sm:h-11 sm:w-11 ${className}`}
      fill="none"
    >
      <path d="M4 44V10C4 6.686 6.686 4 10 4H44" stroke="currentColor" strokeWidth="2" />
      <path d="M12 40V16C12 13.79 13.79 12 16 12H40" stroke="currentColor" strokeWidth="1.2" />
      <path d="M12 24H20V16M24 12V20H16" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="16" cy="16" r="2" fill="currentColor" />
    </svg>
  );
}

const SCALLOP_STROKE = '%235D769D';

const SCALLOP_TOP_BG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='26' height='14' viewBox='0 0 26 14'%3E%3Cpath d='M0 1.5 L26 1.5' stroke='${SCALLOP_STROKE}' stroke-width='2.1' fill='none'/%3E%3Cpath d='M0.8 1.5 Q13 13.5 25.2 1.5' stroke='${SCALLOP_STROKE}' stroke-width='1.9' stroke-linecap='round' fill='none'/%3E%3C/svg%3E")`;
const SCALLOP_BOTTOM_BG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='26' height='14' viewBox='0 0 26 14'%3E%3Cpath d='M0 12.5 L26 12.5' stroke='${SCALLOP_STROKE}' stroke-width='2.1' fill='none'/%3E%3Cpath d='M0.8 12.5 Q13 0.5 25.2 12.5' stroke='${SCALLOP_STROKE}' stroke-width='1.9' stroke-linecap='round' fill='none'/%3E%3C/svg%3E")`;
const SCALLOP_LEFT_BG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='26' viewBox='0 0 14 26'%3E%3Cpath d='M1.5 0 L1.5 26' stroke='${SCALLOP_STROKE}' stroke-width='2.1' fill='none'/%3E%3Cpath d='M1.5 0.8 Q13.5 13 1.5 25.2' stroke='${SCALLOP_STROKE}' stroke-width='1.9' stroke-linecap='round' fill='none'/%3E%3C/svg%3E")`;
const SCALLOP_RIGHT_BG = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='26' viewBox='0 0 14 26'%3E%3Cpath d='M12.5 0 L12.5 26' stroke='${SCALLOP_STROKE}' stroke-width='2.1' fill='none'/%3E%3Cpath d='M12.5 0.8 Q0.5 13 12.5 25.2' stroke='${SCALLOP_STROKE}' stroke-width='1.9' stroke-linecap='round' fill='none'/%3E%3C/svg%3E")`;

function ScallopedStationInnerBorder() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {/* 4 tiled hand-drawn scalloped edges */}
      <div
        className="absolute top-0 right-[12px] left-[12px] h-[14px]"
        style={{ backgroundImage: SCALLOP_TOP_BG, backgroundRepeat: 'repeat-x' }}
      />
      <div
        className="absolute right-[12px] bottom-0 left-[12px] h-[14px]"
        style={{ backgroundImage: SCALLOP_BOTTOM_BG, backgroundRepeat: 'repeat-x' }}
      />
      <div
        className="absolute top-[12px] bottom-[12px] left-0 w-[14px]"
        style={{ backgroundImage: SCALLOP_LEFT_BG, backgroundRepeat: 'repeat-y' }}
      />
      <div
        className="absolute top-[12px] right-0 bottom-[12px] w-[14px]"
        style={{ backgroundImage: SCALLOP_RIGHT_BG, backgroundRepeat: 'repeat-y' }}
      />

      {/* 4 clean square corners joining outer slate-blue outline */}
      <div className="absolute top-0 left-0 h-[13px] w-[13px] border-t-[2.1px] border-l-[2.1px] border-[#5D769D] bg-white" />
      <div className="absolute top-0 right-0 h-[13px] w-[13px] border-t-[2.1px] border-r-[2.1px] border-[#5D769D] bg-white" />
      <div className="absolute bottom-0 left-0 h-[13px] w-[13px] border-b-[2.1px] border-l-[2.1px] border-[#5D769D] bg-white" />
      <div className="absolute right-0 bottom-0 h-[13px] w-[13px] border-r-[2.1px] border-b-[2.1px] border-[#5D769D] bg-white" />
    </div>
  );
}

export function StationsOverview() {
  const [hoveredIndex, setHoveredIndex] = useState<string | null>(null);

  return (
    <section
      aria-labelledby="cham-vao-hue-heading"
      className="mx-auto max-w-[1320px] px-3 py-8 sm:px-6 lg:py-12"
    >
      {/* Framed Silk & Huế Brocade Canvas matching Slide 3 Demo */}
      <div
        className="relative overflow-hidden rounded-[26px] border border-[#cfa159]/75 px-4 py-10 shadow-[0_18px_50px_rgba(120,62,14,0.08)] sm:rounded-[34px] sm:px-8 sm:py-14 lg:px-12"
        style={{
          backgroundColor: '#FFFAE6',
          backgroundImage: "url('/assets/hue-stations-pattern.png')",
          backgroundRepeat: 'repeat',
          backgroundSize: '86px 119px',
        }}
      >
        {/* Inner Hairline Frame & 4 Traditional Huế Triện Corner Ornaments */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-[18px] border border-[#c88d3a]/35 sm:inset-4 sm:rounded-[26px]"
        />
        <HueCornerOrnament className="absolute top-4 left-4 sm:top-6 sm:left-6" />
        <HueCornerOrnament className="absolute top-4 right-4 rotate-90 sm:top-6 sm:right-6" />
        <HueCornerOrnament className="absolute bottom-4 left-4 -rotate-90 sm:bottom-6 sm:left-6" />
        <HueCornerOrnament className="absolute right-4 bottom-4 rotate-180 sm:right-6 sm:bottom-6" />

        {/* Soft center vignette glow so typography and cards breathe clearly */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-[#FFFAE6]/88 via-[#FFFAE6]/48 to-transparent"
        />

        {/* TOP HEADER: Exact Demo "CHẠM VÀO HUẾ" Gradient Display Typography */}
        <motion.div
          initial={{ opacity: 0.9, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ type: 'spring', stiffness: 220, damping: 28 }}
          className="relative z-10 flex flex-col items-center text-center"
        >
          <h2
            id="cham-vao-hue-heading"
            className="select-none uppercase leading-[1.22] tracking-[0.04em] font-bold pt-2 pb-1 text-[clamp(3rem,8vw,6.2rem)]"
            style={{
              fontFamily: '"Oswald", "Barlow Condensed", "Plus Jakarta Sans", sans-serif',
              backgroundImage:
                'linear-gradient(180deg, #B83F0A 0%, #CC5D1D 55%, #E09A66 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent',
            }}
          >
            CHẠM VÀO HUẾ
          </h2>

          {/* Lotus-Diamond Imperial Divider */}
          <div className="mt-2 flex items-center gap-3 text-[#b78c50]">
            <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-[#C75816]/60 sm:w-20" />
            <svg aria-hidden="true" viewBox="0 0 24 16" className="h-3.5 w-5 text-[#8D2315]">
              <path d="M12 1L16 8L12 15L8 8L12 1Z" fill="currentColor" opacity="0.85" />
              <path d="M4 8L7 5.5L7 10.5L4 8ZM20 8L17 5.5L17 10.5L20 8Z" fill="#C75816" />
            </svg>
            <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-[#C75816]/60 sm:w-20" />
          </div>

          <p className="mt-3 max-w-2xl font-serif text-sm font-medium italic text-[#5e2914] sm:text-base">
            “Từ trang sách giấy ở Thư viện Nguyễn Trường Tộ đến nhịp sống di sản Cố đô — Đọc sâu để hiểu thật, nghĩ rộng để kiến tạo.”
          </p>
        </motion.div>

        {/* Mobile swipe cue */}
        <div className="relative z-10 mt-6 flex items-center justify-center text-xs font-medium text-[#7c5c3c] md:hidden">
          Vuốt ngang để khám phá 3 Trạm →
        </div>

        {/* 3 CLASSICAL HUẾ STATION FRAMES: Hovering one focuses it & scales down the other 2 */}
        <div
          onMouseLeave={() => setHoveredIndex(null)}
          className="no-scrollbar relative z-10 mt-3 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 py-5 md:mt-9 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible"
        >
          {STATIONS.map((station, i) => {
            const Icon = station.icon;
            const isHovered = hoveredIndex === station.index;
            const isReceded = hoveredIndex !== null && hoveredIndex !== station.index;

            return (
              <motion.div
                key={station.index}
                initial={{ opacity: 0.9, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ type: 'spring', stiffness: 240, damping: 28, delay: i * 0.06 }}
                className="flex min-w-[84vw] snap-center sm:min-w-[60vw] md:min-w-0"
                style={{ zIndex: isHovered ? 20 : 1 }}
              >
                <motion.button
                  type="button"
                  animate={{
                    scale: isHovered ? 1.05 : isReceded ? 0.9 : 1,
                    y: isHovered ? -8 : isReceded ? 6 : 0,
                    opacity: isReceded ? 0.74 : 1,
                  }}
                  whileTap={{ scale: 0.96 }}
                  transition={{
                    type: 'spring',
                    stiffness: 330,
                    damping: 25,
                    mass: 0.85,
                  }}
                  onMouseEnter={() => setHoveredIndex(station.index)}
                  onFocus={() => setHoveredIndex(station.index)}
                  onBlur={() => setHoveredIndex(null)}
                  onClick={() => smoothScrollTo(station.target)}
                  style={{
                    backgroundColor: '#FFFFFF',
                    backgroundImage:
                      'repeating-linear-gradient(90deg, #9BB0D1 0px, #9BB0D1 3.5px, #FFFFFF 3.5px, #FFFFFF 8.5px)',
                    boxShadow: isHovered
                      ? '0 24px 52px rgba(61, 86, 122, 0.25)'
                      : '0 10px 26px rgba(61, 86, 122, 0.11)',
                  }}
                  className="group relative flex w-full flex-col justify-between border border-[#9BB0D1]/55 p-[13px] text-left sm:p-[16px]"
                >
                {/* White breathing border between vertical stripes and scalloped frame */}
                <div className="flex flex-1 flex-col bg-white p-[5px] sm:p-[6px]">
                  {/* Clean White Stationery Card with Scalloped Hand-Drawn Slate-Blue Inner Frame */}
                  <div className="relative flex flex-1 flex-col justify-between bg-white px-6 pt-7 pb-6 sm:px-7">
                    <ScallopedStationInnerBorder />

                    <div className="relative z-10">
                    {/* Top Classical Plaque Header + Traditional Seal Stamp */}
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div
                          className="inline-flex items-center gap-1.5 font-serif text-[11px] font-bold uppercase tracking-[0.18em]"
                          style={{ color: station.accent }}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          <span>Trạm {station.roman} · {station.hueColorName}</span>
                        </div>
                        <div className="mt-1 font-mono text-[10.5px] tracking-wide text-[#7c5c3c]">
                          {station.subtitle}
                        </div>
                      </div>

                      {/* Classical Square Woodblock Seal (Ấn triện thư viện) */}
                      <div
                        aria-hidden="true"
                        className="flex h-11 w-11 shrink-0 flex-col items-center justify-center rounded-[3px] border-2 font-serif text-[11px] font-bold tracking-wider transition-transform duration-300 group-hover:rotate-[-4deg] group-hover:scale-105"
                        style={{
                          borderColor: station.accent,
                          color: station.accent,
                          backgroundColor: station.sealBg,
                        }}
                      >
                        <span className="leading-none">{station.seal}</span>
                        <span className="mt-0.5 text-[8px] font-mono opacity-80">
                          {station.index}
                        </span>
                      </div>
                    </div>

                    {/* Classical Double Hairline Separator under Title */}
                    <div className="mt-4 text-center">
                      <h3
                        className="font-serif text-[26px] font-bold tracking-tight sm:text-[28px]"
                        style={{ color: station.accent }}
                      >
                        {station.name}
                      </h3>
                      <div className="mx-auto mt-2 flex w-3/4 items-center justify-center gap-2">
                        <span
                          className="h-[1px] flex-1 opacity-45"
                          style={{ backgroundColor: station.accent }}
                        />
                        <span
                          className="h-1.5 w-1.5 rotate-45"
                          style={{ backgroundColor: '#C75816' }}
                        />
                        <span
                          className="h-[1px] flex-1 opacity-45"
                          style={{ backgroundColor: station.accent }}
                        />
                      </div>
                    </div>

                    <p className="mt-3.5 text-[13.5px] leading-[1.7] text-[#453528]">
                      {station.theory}
                    </p>

                    {/* Classical Archival Spec Tags */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {station.highlights.map((h) => (
                        <span
                          key={h}
                          className="rounded-[3px] border px-2 py-0.5 text-[11px] font-medium"
                          style={{
                            borderColor: `${station.accent}38`,
                            backgroundColor: '#FFFDF5',
                            color: station.accent,
                          }}
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer Link */}
                  <div className="relative z-10 mt-6 flex items-center justify-between border-t border-[#5D769D]/25 pt-3.5">
                    <span
                      className="font-serif text-xs font-bold italic tracking-wide"
                      style={{ color: station.accent }}
                    >
                      Mở không gian {station.name}
                    </span>
                    <span
                      className="grid h-8 w-8 place-items-center rounded-full border border-[#5D769D]/40 text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{
                        backgroundColor: station.accent,
                      }}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
                </div>
                </motion.button>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Cultural Thread Bar connecting the 3 stations */}
        <div className="relative z-10 mt-6 hidden items-center justify-center gap-4 text-xs font-semibold text-[#6b2f16] md:flex">
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rotate-45 bg-[#1E4352]" />
            I. Tiếp cận số &amp; Sách giấy
          </span>
          <span className="h-[1px] w-12 bg-[#c88d3a]/60" aria-hidden="true" />
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rotate-45 bg-[#8D2315]" />
            II. Đọc phản biện liên môn
          </span>
          <span className="h-[1px] w-12 bg-[#c88d3a]/60" aria-hidden="true" />
          <span className="inline-flex items-center gap-2">
            <span className="h-2 w-2 rotate-45 bg-[#5B2C49]" />
            III. Đồng kiến tạo &amp; Lan tỏa Huế
          </span>
        </div>
      </div>
    </section>
  );
}

