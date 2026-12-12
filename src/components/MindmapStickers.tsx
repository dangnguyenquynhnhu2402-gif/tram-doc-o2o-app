import React from 'react';

export interface MindmapColorTheme {
  id: string;
  name: string;
  accent: string;
  bg: string;
  border: string;
  text: string;
  pillBg: string;
}

export const MINDMAP_COLORS: MindmapColorTheme[] = [
  {
    id: 'plum',
    name: 'Tím Sông Hương',
    accent: '#6B2D5C',
    bg: '#FAF2F8',
    border: '#C48AB7',
    text: '#45183A',
    pillBg: '#EFE0EC',
  },
  {
    id: 'lapis',
    name: 'Lam Pháp Lam',
    accent: '#1E4352',
    bg: '#EEF5F8',
    border: '#76A4B5',
    text: '#132D38',
    pillBg: '#DCEAF0',
  },
  {
    id: 'crimson',
    name: 'Son Hoàng Thành',
    accent: '#BC2C29',
    bg: '#FDF2F0',
    border: '#E28C88',
    text: '#6E1614',
    pillBg: '#F9DFDC',
  },
  {
    id: 'gold',
    name: 'Vàng Kinh Thành',
    accent: '#B7791F',
    bg: '#FEF9E7',
    border: '#DFB664',
    text: '#68410B',
    pillBg: '#FAEECC',
  },
  {
    id: 'jade',
    name: 'Ngọc Bích Thiên Mụ',
    accent: '#1B6B58',
    bg: '#ECF8F4',
    border: '#6EBFA9',
    text: '#114539',
    pillBg: '#D8F0E8',
  },
  {
    id: 'indigo',
    name: 'Chàm Làng Nghề',
    accent: '#273E63',
    bg: '#EFF3F9',
    border: '#7E96BD',
    text: '#182842',
    pillBg: '#DFE6F2',
  },
  {
    id: 'amber',
    name: 'Cam Phượng Vĩ',
    accent: '#C75816',
    bg: '#FFF4EB',
    border: '#EA9D6C',
    text: '#733008',
    pillBg: '#FDE4D2',
  },
  {
    id: 'lotus',
    name: 'Hồng Sen Tịnh Tâm',
    accent: '#B83B68',
    bg: '#FDF0F5',
    border: '#E38DAE',
    text: '#6D1D3B',
    pillBg: '#F9DCE7',
  },
];

export const CANVAS_BACKGROUNDS = [
  { id: 'parchment', name: 'Giấy Dó Kem', bg: '#FAF5E8', dot: 'rgba(139, 108, 66, 0.16)' },
  { id: 'snow', name: 'Trắng Sáng', bg: '#FFFFFF', dot: 'rgba(30, 67, 82, 0.12)' },
  { id: 'mist', name: 'Lam Sương Huế', bg: '#F2F6F8', dot: 'rgba(30, 67, 82, 0.16)' },
  { id: 'violet', name: 'Tím Phấn Nhẹ', bg: '#F8F2F7', dot: 'rgba(107, 45, 92, 0.16)' },
] as const;

export interface MindmapStickerDef {
  id: string;
  label: string;
  category: 'hue' | 'music' | 'thinking';
}

export const MINDMAP_STICKERS: MindmapStickerDef[] = [
  { id: 'lute', label: 'Đàn Nguyệt Ca Huế', category: 'music' },
  { id: 'music-note', label: 'Làn Điệu Ngân Nga', category: 'music' },
  { id: 'lotus', label: 'Hoa Sen Tịnh Tâm', category: 'hue' },
  { id: 'non-la', label: 'Nón Bài Thơ', category: 'hue' },
  { id: 'river', label: 'Sóng Sông Hương', category: 'hue' },
  { id: 'pavilion', label: 'Mái Ngói Hoàng Thành', category: 'hue' },
  { id: 'lantern', label: 'Đèn Lồng Cố Đô', category: 'hue' },
  { id: 'book', label: 'Trang Sách Châu Ngọc', category: 'thinking' },
  { id: 'brush', label: 'Bút Lông Soạn Giả', category: 'thinking' },
  { id: 'bulb', label: 'Ý Tưởng Mới', category: 'thinking' },
  { id: 'lens', label: 'Lăng Kính Đa Chiều', category: 'thinking' },
  { id: 'compass', label: 'Kết Nối Thực Tiễn', category: 'thinking' },
  { id: 'star', label: 'Điểm Nhấn Tinh Hoa', category: 'thinking' },
  { id: 'mic', label: 'Podcast Cố Đô', category: 'music' },
];

export function getColorTheme(colorId?: string): MindmapColorTheme {
  return MINDMAP_COLORS.find((c) => c.id === colorId) ?? MINDMAP_COLORS[0];
}

export function MindmapStickerGlyph({
  stickerId,
  className = 'h-7 w-7',
}: {
  stickerId?: string;
  className?: string;
}) {
  switch (stickerId) {
    case 'lute':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <circle cx="16" cy="24" r="10.5" fill="#F6C86E" stroke="#683812" strokeWidth="1.8" />
          <circle cx="16" cy="24" r="3.2" fill="#8D2315" />
          <path d="M23 17 L34 6" stroke="#683812" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="34.5" cy="5.5" r="2.2" fill="#BC2C29" />
          <path d="M14 14 L32 8" stroke="#FAF5E8" strokeWidth="0.9" opacity="0.85" />
          <path d="M18 19 L34 9" stroke="#FAF5E8" strokeWidth="0.9" opacity="0.85" />
        </svg>
      );
    case 'music-note':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <rect x="4" y="4" width="32" height="32" rx="10" fill="#F4E3F0" stroke="#6B2D5C" strokeWidth="1.6" />
          <path d="M16 26 V12 L29 9 V23" fill="none" stroke="#6B2D5C" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="13" cy="27" rx="4" ry="3" fill="#BC2C29" />
          <ellipse cx="26" cy="24" rx="4" ry="3" fill="#BC2C29" />
        </svg>
      );
    case 'lotus':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <path d="M20 7 C25 14 25 24 20 30 C15 24 15 14 20 7 Z" fill="#E86A92" stroke="#7E1E40" strokeWidth="1.4" />
          <path d="M20 30 C12 27 8 20 9 13 C14 15 18 21 20 30 Z" fill="#F497B6" stroke="#7E1E40" strokeWidth="1.4" />
          <path d="M20 30 C28 27 32 20 31 13 C26 15 22 21 20 30 Z" fill="#F497B6" stroke="#7E1E40" strokeWidth="1.4" />
          <path d="M8 31 Q20 35 32 31" fill="none" stroke="#1B6B58" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      );
    case 'non-la':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <path d="M20 9 L36 27 Q20 32 4 27 Z" fill="#F3DC99" stroke="#78521A" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M20 9 L13 28.5 M20 9 L20 29.5 M20 9 L27 28.5" stroke="#BA833E" strokeWidth="1.1" />
          <path d="M12 28 Q20 37 28 28" fill="none" stroke="#6B2D5C" strokeWidth="1.8" />
        </svg>
      );
    case 'river':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <circle cx="20" cy="20" r="16" fill="#E1F2F7" stroke="#1E4352" strokeWidth="1.5" />
          <path d="M7 18 Q13 13 20 18 T33 18" fill="none" stroke="#1E6B82" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M8 25 Q14 20 21 25 T32 25" fill="none" stroke="#1B6B58" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="27" cy="11" r="3" fill="#F5A623" />
        </svg>
      );
    case 'pavilion':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <path d="M5 19 Q20 9 35 19 L31 22 H9 Z" fill="#BC2C29" stroke="#611408" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M9 14 Q20 7 31 14" fill="none" stroke="#F5B841" strokeWidth="2" strokeLinecap="round" />
          <rect x="11" y="22" width="18" height="10" fill="#FBF5E6" stroke="#611408" strokeWidth="1.5" />
          <rect x="17" y="24" width="6" height="8" fill="#8D2315" />
          <path d="M7 33 H33" stroke="#273E63" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'lantern':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <line x1="20" y1="4" x2="20" y2="9" stroke="#68410B" strokeWidth="2" />
          <ellipse cx="20" cy="20" rx="11" ry="10" fill="#F9A43E" stroke="#8D2315" strokeWidth="1.8" />
          <ellipse cx="20" cy="20" rx="5.5" ry="10" fill="#FFD166" stroke="#8D2315" strokeWidth="1.2" />
          <rect x="15" y="9" width="10" height="2.6" rx="1" fill="#8D2315" />
          <rect x="15" y="29" width="10" height="2.6" rx="1" fill="#8D2315" />
          <line x1="20" y1="31.5" x2="20" y2="37" stroke="#BC2C29" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'book':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <path d="M6 10 Q13 8 20 12 Q27 8 34 10 V30 Q27 28 20 32 Q13 28 6 30 Z" fill="#FFFDF7" stroke="#1E4352" strokeWidth="1.8" strokeLinejoin="round" />
          <line x1="20" y1="12" x2="20" y2="32" stroke="#1E4352" strokeWidth="1.6" />
          <path d="M9 16 H17 M9 21 H17 M23 16 H31 M23 21 H31" stroke="#B7791F" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'brush':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <path d="M29 6 L34 11 L17 28 L12 23 Z" fill="#B7791F" stroke="#533208" strokeWidth="1.5" />
          <path d="M12 23 C8 25 6 30 7 33 C11 34 15 31 17 28 Z" fill="#1E293B" stroke="#1E293B" strokeWidth="1.2" />
          <path d="M8 34 Q18 36 30 33" fill="none" stroke="#BC2C29" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'bulb':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <path d="M14 24 C10 21 10 13 15 9 C18 7 22 7 25 9 C30 13 30 21 26 24 L25 28 H15 Z" fill="#FFE074" stroke="#8F5B0B" strokeWidth="1.8" />
          <rect x="16" y="29" width="8" height="4" rx="1.5" fill="#CBD5E1" stroke="#475569" strokeWidth="1.3" />
          <path d="M20 3 V5 M33 10 L31 12 M7 10 L9 12" stroke="#E08B19" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'lens':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <circle cx="17" cy="17" r="10.5" fill="#DFF2F8" stroke="#1E4352" strokeWidth="2.2" />
          <path d="M13 14 Q17 11 21 14" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          <line x1="25" y1="25" x2="34" y2="34" stroke="#8D2315" strokeWidth="3.6" strokeLinecap="round" />
        </svg>
      );
    case 'compass':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <circle cx="20" cy="20" r="15" fill="#FEF9E7" stroke="#273E63" strokeWidth="2" />
          <polygon points="20,9 24,20 20,18 16,20" fill="#BC2C29" />
          <polygon points="20,31 24,20 20,22 16,20" fill="#273E63" />
          <circle cx="20" cy="20" r="2" fill="#FFFFFF" />
        </svg>
      );
    case 'star':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <polygon
            points="20,4 24.7,13.6 35.3,15.1 27.6,22.6 29.5,33.2 20,28.2 10.5,33.2 12.4,22.6 4.7,15.1 15.3,13.6"
            fill="#F9B43B"
            stroke="#8C5308"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'mic':
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <rect x="15" y="7" width="10" height="16" rx="5" fill="#6B2D5C" stroke="#2B0E24" strokeWidth="1.6" />
          <path d="M11 19 A9 9 0 0 0 29 19" fill="none" stroke="#BC2C29" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="20" y1="28" x2="20" y2="34" stroke="#273E63" strokeWidth="2.2" />
          <line x1="14" y1="34" x2="26" y2="34" stroke="#273E63" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
          <circle cx="20" cy="20" r="14" fill="#F9EBC8" stroke="#8C5308" strokeWidth="1.8" />
          <circle cx="20" cy="20" r="5" fill="#BC2C29" />
        </svg>
      );
  }
}
