import { useMemo, useRef, useState, type FormEvent, type PointerEvent as ReactPointerEvent } from 'react';
import {
  Plus,
  Trash2,
  Copy,
  Sparkles,
  Download,
  Compass,
  GitFork,
  Sticker,
  Send,
} from 'lucide-react';
import { HERITAGE_ITEMS } from '../data/heritageData';
import {
  CANVAS_BACKGROUNDS,
  MINDMAP_COLORS,
  MINDMAP_STICKERS,
  MindmapStickerGlyph,
  getColorTheme,
} from './MindmapStickers';

export type MindmapNodeShape = 'rounded' | 'card' | 'pill' | 'dashed';

export interface MindmapNodeData {
  id: string;
  category: 'essence' | 'econ-law' | 'history' | 'solution' | 'custom';
  label: string;
  detail: string;
  parentId?: string;
  colorId?: string;
  stickerId?: string;
  shape?: MindmapNodeShape;
  x?: number;
  y?: number;
}

export interface CanvasStickerData {
  id: string;
  stickerId: string;
  x: number;
  y: number;
  scale?: number;
}

export interface MindmapDocument {
  title: string;
  bookId: string;
  centerColorId: string;
  centerStickerId: string;
  centerX: number;
  centerY: number;
  canvasBg: string;
  nodes: MindmapNodeData[];
  canvasStickers: CanvasStickerData[];
}

const LOGICAL_W = 1000;
const LOGICAL_H = 620;

function buildTemplate(
  templateKey:
    | 'huedepnhutranh'
    | 'hueconlaivoidisan'
    | 'thienmu'
    | 'loicachaungoc'
    | 'dangvanhoa'
    | 'blank'
): MindmapDocument {
  if (templateKey === 'huedepnhutranh') {
    return {
      title: 'Huế Đẹp Như Tranh – Ký ức B.A.V.H',
      bookId: 'huedepnhutranh',
      centerColorId: 'gold',
      centerStickerId: 'book',
      centerX: 500,
      centerY: 310,
      canvasBg: 'parchment',
      nodes: [
        {
          id: 'n1',
          parentId: 'center',
          category: 'essence',
          label: '01. Sông Hương & Cầu Trường Tiền',
          detail: 'Dòng sông, cây cầu, bến nước mở ra góc nhìn cảnh quan và đời sống đô thị bên Hương Giang.',
          colorId: 'lapis',
          stickerId: 'river',
          shape: 'rounded',
          x: 205,
          y: 125,
        },
        {
          id: 'n2',
          parentId: 'center',
          category: 'history',
          label: '02. Kinh thành & Hoàng cung Huế',
          detail: 'Thành lũy, cửa thành và không gian cung đình tái hiện quy hoạch kinh đô triều Nguyễn.',
          colorId: 'crimson',
          stickerId: 'pavilion',
          shape: 'card',
          x: 205,
          y: 325,
        },
        {
          id: 'n3',
          parentId: 'center',
          category: 'custom',
          label: '03. Phố phường & Chợ Đông Ba',
          detail: 'Nhịp sống thường nhật, giao thương và sinh hoạt dân gian ngoài vòng tường thành.',
          colorId: 'amber',
          stickerId: 'non-la',
          shape: 'pill',
          x: 235,
          y: 505,
        },
        {
          id: 'n4',
          parentId: 'center',
          category: 'econ-law',
          label: '04. Lăng tẩm & Chùa chiền',
          detail: 'Kiến trúc, tín ngưỡng, mỹ thuật gắn với đời sống tinh thần của người dân xứ Huế.',
          colorId: 'plum',
          stickerId: 'lantern',
          shape: 'rounded',
          x: 790,
          y: 170,
        },
        {
          id: 'n5',
          parentId: 'center',
          category: 'solution',
          label: '05. Vùng phụ cận & Đối chiếu nay',
          detail: 'Ngự Bình, Cồn Hến, Thuận An hòa quyện thiên nhiên – nối thành Bản đồ Dấu ấn Huế xưa.',
          colorId: 'jade',
          stickerId: 'compass',
          shape: 'dashed',
          x: 790,
          y: 445,
        },
      ],
      canvasStickers: [
        { id: 'cs1', stickerId: 'lotus', x: 500, y: 100, scale: 1 },
        { id: 'cs2', stickerId: 'lens', x: 590, y: 515, scale: 1 },
      ],
    };
  }

  if (templateKey === 'hueconlaivoidisan') {
    return {
      title: 'Huế còn lại với di sản – 5 Mạch khảo cứu',
      bookId: 'hueconlaivoidisan',
      centerColorId: 'jade',
      centerStickerId: 'pavilion',
      centerX: 500,
      centerY: 310,
      canvasBg: 'parchment',
      nodes: [
        {
          id: 'n1',
          parentId: 'center',
          category: 'essence',
          label: '01. Kiến trúc & Di tích cung đình',
          detail: 'Quy hoạch Kinh thành, cung điện, lăng tẩm triều Nguyễn hài hòa phong thủy sông Hương – núi Ngự.',
          colorId: 'crimson',
          stickerId: 'pavilion',
          shape: 'rounded',
          x: 205,
          y: 125,
        },
        {
          id: 'n2',
          parentId: 'center',
          category: 'history',
          label: '02. Di sản tư liệu & Hán Nôm',
          detail: 'Châu bản, Mộc bản, văn bia Ngự chế và thư tịch Hán Nôm lưu giữ ký ức hành chính – văn hóa Cố đô.',
          colorId: 'lapis',
          stickerId: 'book',
          shape: 'card',
          x: 205,
          y: 320,
        },
        {
          id: 'n3',
          parentId: 'center',
          category: 'custom',
          label: '03. Văn hóa phi vật thể & Nghệ thuật',
          detail: 'Nhã nhạc cung đình, Ca Huế, tuồng cổ, lễ hội và làng nghề thủ công trao truyền qua nhiều thế hệ.',
          colorId: 'plum',
          stickerId: 'lute',
          shape: 'pill',
          x: 235,
          y: 505,
        },
        {
          id: 'n4',
          parentId: 'center',
          category: 'econ-law',
          label: '04. Tín ngưỡng & Tôn giáo',
          detail: 'Sự giao thoa Phật giáo Đàng Trong, cổ tự bên sông Hương, tín ngưỡng thờ Mẫu và điện miếu.',
          colorId: 'gold',
          stickerId: 'lantern',
          shape: 'rounded',
          x: 790,
          y: 170,
        },
        {
          id: 'n5',
          parentId: 'center',
          category: 'solution',
          label: '05. Bảo tồn & Phát huy hôm nay',
          detail: 'Nối điểm di sản trên Mạch Huế Map, số hóa QR tư liệu và lan tỏa trách nhiệm của thế hệ trẻ NTT.',
          colorId: 'jade',
          stickerId: 'compass',
          shape: 'dashed',
          x: 790,
          y: 445,
        },
      ],
      canvasStickers: [
        { id: 'cs1', stickerId: 'lotus', x: 500, y: 100, scale: 1 },
        { id: 'cs2', stickerId: 'river', x: 590, y: 515, scale: 1 },
      ],
    };
  }

  if (templateKey === 'thienmu') {
    return {
      title: 'Kiến trúc chùa Thiên Mụ – Hà Xuân Dương',
      bookId: 'thienmu',
      centerColorId: 'lapis',
      centerStickerId: 'pavilion',
      centerX: 500,
      centerY: 310,
      canvasBg: 'parchment',
      nodes: [
        {
          id: 'n1',
          parentId: 'center',
          category: 'essence',
          label: 'Địa thế đồi Hà Khê & Cảnh quan',
          detail: 'Tả ngạn sông Hương, thế hồi long, minh đường tụ thủy; mặt bằng giật cấp nương theo dốc đồi tự nhiên.',
          colorId: 'jade',
          stickerId: 'river',
          shape: 'rounded',
          x: 205,
          y: 135,
        },
        {
          id: 'n2',
          parentId: 'center',
          category: 'history',
          label: 'Tiến trình lịch sử 1601 – Triều Nguyễn',
          detail: 'Khởi lập 1601 (Nguyễn Hoàng), đại trùng tu 1710–1715 (Nguyễn Phúc Chu), tháp Phước Duyên thời Thiệu Trị.',
          colorId: 'gold',
          stickerId: 'book',
          shape: 'card',
          x: 205,
          y: 330,
        },
        {
          id: 'n3',
          parentId: 'center',
          category: 'custom',
          label: 'Không gian Ngoại vi & Nội tự',
          detail: 'Ngoại vi: bậc cấp, 4 trụ biểu, bi đình, Đại Hồng Chung, tháp Phước Duyên. Nội tự: Nghi Môn, trùng thiềm điệp ốc.',
          colorId: 'crimson',
          stickerId: 'pavilion',
          shape: 'pill',
          x: 235,
          y: 500,
        },
        {
          id: 'n4',
          parentId: 'center',
          category: 'econ-law',
          label: 'Nghệ thuật & Thủ công truyền thống',
          detail: 'Khung gỗ lim, ngói lưu ly, mộc nhà rường, đúc đồng, chạm đá, đắp vữa vôi và khảm sành sứ – pháp lam.',
          colorId: 'plum',
          stickerId: 'lens',
          shape: 'rounded',
          x: 790,
          y: 165,
        },
        {
          id: 'n5',
          parentId: 'center',
          category: 'solution',
          label: 'Bảo tồn & Lan tỏa của Gen Z NTT',
          detail: 'Đối chiếu thực địa, kể câu chuyện kiến trúc qua Sơ đồ tư duy và Podcast để giữ gìn di sản Cố đô.',
          colorId: 'amber',
          stickerId: 'compass',
          shape: 'dashed',
          x: 790,
          y: 440,
        },
      ],
      canvasStickers: [
        { id: 'cs1', stickerId: 'lotus', x: 500, y: 100, scale: 1 },
        { id: 'cs2', stickerId: 'lantern', x: 600, y: 520, scale: 1 },
      ],
    };
  }

  if (templateKey === 'loicachaungoc') {
    return {
      title: 'Lời ca châu ngọc – 102 bài bản lời ca Huế',
      bookId: 'loicachaungoc',
      centerColorId: 'plum',
      centerStickerId: 'lute',
      centerX: 500,
      centerY: 310,
      canvasBg: 'parchment',
      nodes: [
        {
          id: 'n1',
          parentId: 'center',
          category: 'essence',
          label: 'Ý nghĩa nhan đề & Khởi nguồn',
          detail: '102 bài bản như những viên ngọc quý kết tinh tâm hồn, tài hoa xứ Huế; bài viết mở đầu của TS. Trần Văn Dũng.',
          colorId: 'gold',
          stickerId: 'book',
          shape: 'rounded',
          x: 205,
          y: 125,
        },
        {
          id: 'n2',
          parentId: 'center',
          category: 'history',
          label: 'Thiên nhiên & Tâm thức Huế',
          detail: 'Sông Hương, núi Ngự, chùa Thiên Mụ, thôn Vỹ Dạ cùng tình tri âm, đạo hiếu, nghĩa thầy trò và lòng hướng thiện.',
          colorId: 'lapis',
          stickerId: 'river',
          shape: 'card',
          x: 205,
          y: 325,
        },
        {
          id: 'n3',
          parentId: 'center',
          category: 'custom',
          label: 'Hệ thống làn điệu Ca Huế',
          detail: 'Thính phòng & dân gian: Đăng đàn cung, Thập thủ liên hoàn, Nam bình, Nam ai, Tứ đại cảnh, Hành vân, Hò mái nhì…',
          colorId: 'lotus',
          stickerId: 'music-note',
          shape: 'pill',
          x: 235,
          y: 505,
        },
        {
          id: 'n4',
          parentId: 'center',
          category: 'econ-law',
          label: 'Dấu ấn các Soạn giả',
          detail: 'Mai Am, Nguyễn Phúc Ưng Thiều, Tôn Thất Mỹ, Ưng Bình Thúc Giạ Thị, Tôn Thất Viễn Bào, Tôn Nữ Lệ Hoa.',
          colorId: 'crimson',
          stickerId: 'brush',
          shape: 'rounded',
          x: 790,
          y: 145,
        },
        {
          id: 'n5',
          parentId: 'center',
          category: 'solution',
          label: 'Cách lan tỏa của học sinh NTT',
          detail: 'Nghe – đối chiếu lời ca với Ca Huế hôm nay, tạo Podcast & chia sẻ di sản đến bạn bè cùng trang lứa.',
          colorId: 'jade',
          stickerId: 'bulb',
          shape: 'dashed',
          x: 790,
          y: 445,
        },
        {
          id: 'n6',
          parentId: 'n4',
          category: 'custom',
          label: 'Chân dung & Bảo tồn',
          detail: 'Phụ lục nghiên cứu, hồi ức giúp bảo tồn tư liệu và tri ân những người giữ hồn Ca Huế.',
          colorId: 'amber',
          stickerId: 'star',
          shape: 'card',
          x: 845,
          y: 290,
        },
      ],
      canvasStickers: [
        { id: 'cs1', stickerId: 'non-la', x: 420, y: 110, scale: 1 },
        { id: 'cs2', stickerId: 'lotus', x: 585, y: 520, scale: 1 },
      ],
    };
  }

  if (templateKey === 'dangvanhoa') {
    return {
      title: 'Lễ Trai Đặng Văn Hòa – Chân dung & Di sản',
      bookId: 'dangvanhoa',
      centerColorId: 'amber',
      centerStickerId: 'pavilion',
      centerX: 500,
      centerY: 310,
      canvasBg: 'parchment',
      nodes: [
        {
          id: 'n1',
          parentId: 'center',
          category: 'essence',
          label: '01. Chân dung Nhà Nho quân tử',
          detail: 'Húy Đặng Văn Thiêm, hiệu Lễ Trai; tài đức, bản lĩnh và phẩm chất thanh liêm vùng Cố đô.',
          colorId: 'gold',
          stickerId: 'book',
          shape: 'rounded',
          x: 205,
          y: 125,
        },
        {
          id: 'n2',
          parentId: 'center',
          category: 'history',
          label: '02. Hành trình bốn triều Nguyễn',
          detail: 'Gia Long, Minh Mạng, Thiệu Trị, Tự Đức; đối chiếu Châu bản 2 nhiệm kỳ Tổng đốc Hà–Ninh (1835–1839, 1846–1847).',
          colorId: 'crimson',
          stickerId: 'pavilion',
          shape: 'card',
          x: 205,
          y: 325,
        },
        {
          id: 'n3',
          parentId: 'center',
          category: 'econ-law',
          label: '03. Gắn bó việc dân (1837–1838)',
          detail: 'Tấu xin giảm thuế dân Hà Nội (1837, phạt 6 tháng lương); điều chỉnh thu thuế theo mùa vụ (1838) & trị thủy.',
          colorId: 'jade',
          stickerId: 'river',
          shape: 'pill',
          x: 235,
          y: 505,
        },
        {
          id: 'n4',
          parentId: 'center',
          category: 'custom',
          label: '04. Đóng góp liên vùng & văn hóa',
          detail: 'Cải cách, sử học, giáo dục, văn học, bảo vệ công trình văn hóa Thăng Long – Hà Nội và Nam Định.',
          colorId: 'plum',
          stickerId: 'brush',
          shape: 'rounded',
          x: 790,
          y: 170,
        },
        {
          id: 'n5',
          parentId: 'center',
          category: 'solution',
          label: '05. Di sản Thanh Lương & Hiền Sĩ',
          detail: 'Tư liệu Hán Nôm, văn bia, gia phả, lăng mộ họ Đặng; lan tỏa đức trung thực & trách nhiệm hôm nay.',
          colorId: 'lapis',
          stickerId: 'compass',
          shape: 'dashed',
          x: 790,
          y: 445,
        },
      ],
      canvasStickers: [
        { id: 'cs1', stickerId: 'lantern', x: 500, y: 100, scale: 1 },
        { id: 'cs2', stickerId: 'lens', x: 590, y: 515, scale: 1 },
      ],
    };
  }

  return {
    title: 'Ý tưởng trọng tâm từ trang sách Huế',
    bookId: HERITAGE_ITEMS[0]?.id ?? 'loicachaungoc',
    centerColorId: 'lapis',
    centerStickerId: 'star',
    centerX: 500,
    centerY: 310,
    canvasBg: 'snow',
    nodes: [
      {
        id: 'n1',
        parentId: 'center',
        category: 'essence',
        label: 'Điều tâm đắc nhất',
        detail: 'Nhấn đúp hoặc sửa ở thanh bên để ghi cách hiểu riêng của bạn.',
        colorId: 'plum',
        stickerId: 'bulb',
        shape: 'rounded',
        x: 225,
        y: 230,
      },
      {
        id: 'n2',
        parentId: 'center',
        category: 'solution',
        label: 'Kết nối & Lan tỏa',
        detail: 'Thêm nhánh con, đổi màu sắc hoặc gắn Sticker văn hóa Huế tùy thích.',
        colorId: 'jade',
        stickerId: 'compass',
        shape: 'rounded',
        x: 775,
        y: 380,
      },
    ],
    canvasStickers: [],
  };
}

function autoArrangeRadial(doc: MindmapDocument): MindmapDocument {
  const cx = 500;
  const cy = 310;
  const level1 = doc.nodes.filter((n) => !n.parentId || n.parentId === 'center');
  const others = doc.nodes.filter((n) => n.parentId && n.parentId !== 'center');

  const positioned = new Map<string, { x: number; y: number; angle: number }>();
  const radius1 = 235;
  level1.forEach((node, i) => {
    const angle = (i / Math.max(1, level1.length)) * Math.PI * 2 - Math.PI / 2;
    const x = Math.round(Math.max(115, Math.min(885, cx + Math.cos(angle) * radius1 * 1.25)));
    const y = Math.round(Math.max(85, Math.min(535, cy + Math.sin(angle) * radius1 * 0.88)));
    positioned.set(node.id, { x, y, angle });
  });

  others.forEach((node, idx) => {
    const parentPos = node.parentId ? positioned.get(node.parentId) : undefined;
    const baseAngle = parentPos?.angle ?? (idx * 0.8);
    const px = parentPos?.x ?? cx;
    const py = parentPos?.y ?? cy;
    const offsetAngle = baseAngle + ((idx % 2 === 0 ? 1 : -1) * 0.35);
    const x = Math.round(Math.max(105, Math.min(895, px + Math.cos(offsetAngle) * 160)));
    const y = Math.round(Math.max(75, Math.min(545, py + Math.sin(offsetAngle) * 120)));
    positioned.set(node.id, { x, y, angle: offsetAngle });
  });

  return {
    ...doc,
    centerX: cx,
    centerY: cy,
    nodes: doc.nodes.map((n) => {
      const p = positioned.get(n.id);
      return p ? { ...n, x: p.x, y: p.y } : n;
    }),
  };
}

function autoArrangeTwoSides(doc: MindmapDocument): MindmapDocument {
  const cx = 500;
  const cy = 310;
  const level1 = doc.nodes.filter((n) => !n.parentId || n.parentId === 'center');
  const leftNodes = level1.filter((_, i) => i % 2 === 0);
  const rightNodes = level1.filter((_, i) => i % 2 === 1);
  const others = doc.nodes.filter((n) => n.parentId && n.parentId !== 'center');

  const posMap = new Map<string, { x: number; y: number; side: -1 | 1 }>();
  leftNodes.forEach((n, idx) => {
    const step = 460 / (leftNodes.length + 1);
    posMap.set(n.id, { x: 215, y: Math.round(80 + step * (idx + 1)), side: -1 });
  });
  rightNodes.forEach((n, idx) => {
    const step = 460 / (rightNodes.length + 1);
    posMap.set(n.id, { x: 785, y: Math.round(80 + step * (idx + 1)), side: 1 });
  });
  others.forEach((n, idx) => {
    const parent = n.parentId ? posMap.get(n.parentId) : undefined;
    const side = parent?.side ?? (idx % 2 === 0 ? -1 : 1);
    const px = parent?.x ?? cx;
    const py = parent?.y ?? cy;
    posMap.set(n.id, {
      x: Math.max(105, Math.min(895, px + side * 145)),
      y: Math.max(80, Math.min(540, py + (idx % 2 === 0 ? -70 : 70))),
      side,
    });
  });

  return {
    ...doc,
    centerX: cx,
    centerY: cy,
    nodes: doc.nodes.map((n) => {
      const p = posMap.get(n.id);
      return p ? { ...n, x: p.x, y: p.y } : n;
    }),
  };
}

function computeBezierPath(x1: number, y1: number, x2: number, y2: number): string {
  const dx = x2 - x1;
  const c1x = x1 + dx * 0.45;
  const c2x = x2 - dx * 0.45;
  return `M ${x1} ${y1} C ${c1x} ${y1}, ${c2x} ${y2}, ${x2} ${y2}`;
}

export function normalizeLegacyMindmap(
  title: string,
  bookId: string,
  rawNodes: MindmapNodeData[],
  extra?: Partial<MindmapDocument>
): MindmapDocument {
  const hasPositions = rawNodes.every((n) => typeof n.x === 'number' && typeof n.y === 'number');
  const defaultColors = ['gold', 'lapis', 'crimson', 'jade', 'plum', 'amber'];
  const defaultStickers = ['book', 'lens', 'river', 'bulb', 'music-note', 'star'];

  const enriched: MindmapNodeData[] = rawNodes.map((n, idx) => ({
    ...n,
    parentId: n.parentId || 'center',
    colorId: n.colorId || defaultColors[idx % defaultColors.length],
    stickerId: n.stickerId || defaultStickers[idx % defaultStickers.length],
    shape: n.shape || 'rounded',
  }));

  const doc: MindmapDocument = {
    title,
    bookId,
    centerColorId: extra?.centerColorId || 'plum',
    centerStickerId: extra?.centerStickerId || 'lute',
    centerX: extra?.centerX ?? 500,
    centerY: extra?.centerY ?? 310,
    canvasBg: extra?.canvasBg || 'parchment',
    nodes: enriched,
    canvasStickers: extra?.canvasStickers ?? [],
  };

  return hasPositions ? doc : autoArrangeRadial(doc);
}

interface MindmapCanvasViewProps {
  doc: MindmapDocument;
  interactive?: boolean;
  selectedTarget?: { kind: 'center' } | { kind: 'node'; id: string } | { kind: 'sticker'; id: string } | null;
  onSelectTarget?: (target: { kind: 'center' } | { kind: 'node'; id: string } | { kind: 'sticker'; id: string }) => void;
  onMoveCenter?: (x: number, y: number) => void;
  onMoveNode?: (id: string, x: number, y: number) => void;
  onMoveSticker?: (id: string, x: number, y: number) => void;
}

export function MindmapCanvasView({
  doc,
  interactive = false,
  selectedTarget = null,
  onSelectTarget,
  onMoveCenter,
  onMoveNode,
  onMoveSticker,
}: MindmapCanvasViewProps) {
  const boardRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{
    kind: 'center' | 'node' | 'sticker';
    id?: string;
    startClientX: number;
    startClientY: number;
    origX: number;
    origY: number;
  } | null>(null);

  const bgTheme = CANVAS_BACKGROUNDS.find((b) => b.id === doc.canvasBg) ?? CANVAS_BACKGROUNDS[0];
  const centerTheme = getColorTheme(doc.centerColorId);

  const toLogicalDelta = (dxPx: number, dyPx: number) => {
    const rect = boardRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return { dx: 0, dy: 0 };
    return {
      dx: (dxPx / rect.width) * LOGICAL_W,
      dy: (dyPx / rect.height) * LOGICAL_H,
    };
  };

  const handlePointerDown = (
    e: ReactPointerEvent,
    kind: 'center' | 'node' | 'sticker',
    origX: number,
    origY: number,
    id?: string
  ) => {
    if (!interactive) return;
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    dragRef.current = {
      kind,
      id,
      startClientX: e.clientX,
      startClientY: e.clientY,
      origX,
      origY,
    };
    if (kind === 'center') onSelectTarget?.({ kind: 'center' });
    else if (kind === 'node' && id) onSelectTarget?.({ kind: 'node', id });
    else if (kind === 'sticker' && id) onSelectTarget?.({ kind: 'sticker', id });
  };

  const handlePointerMove = (e: ReactPointerEvent) => {
    const drag = dragRef.current;
    if (!drag || !interactive) return;
    const { dx, dy } = toLogicalDelta(
      e.clientX - drag.startClientX,
      e.clientY - drag.startClientY
    );
    const nx = Math.round(Math.max(85, Math.min(LOGICAL_W - 85, drag.origX + dx)));
    const ny = Math.round(Math.max(55, Math.min(LOGICAL_H - 55, drag.origY + dy)));

    if (drag.kind === 'center') onMoveCenter?.(nx, ny);
    else if (drag.kind === 'node' && drag.id) onMoveNode?.(drag.id, nx, ny);
    else if (drag.kind === 'sticker' && drag.id) onMoveSticker?.(drag.id, nx, ny);
  };

  const handlePointerUp = () => {
    dragRef.current = null;
  };

  const nodeCoords = useMemo(() => {
    const m = new Map<string, { x: number; y: number }>();
    m.set('center', { x: doc.centerX, y: doc.centerY });
    doc.nodes.forEach((n) => {
      m.set(n.id, { x: n.x ?? 500, y: n.y ?? 310 });
    });
    return m;
  }, [doc.centerX, doc.centerY, doc.nodes]);

  return (
    <div
      ref={boardRef}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="relative w-full overflow-hidden rounded-2xl border border-[#172d35]/15 select-none"
      style={{
        aspectRatio: `${LOGICAL_W} / ${LOGICAL_H}`,
        minHeight: '360px',
        backgroundColor: bgTheme.bg,
        backgroundImage: `radial-gradient(${bgTheme.dot} 1.4px, transparent 1.4px)`,
        backgroundSize: '20px 20px',
      }}
    >
      {/* Curved Colored Branches SVG Layer */}
      <svg
        viewBox={`0 0 ${LOGICAL_W} ${LOGICAL_H}`}
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
      >
        {doc.nodes.map((node) => {
          const from = nodeCoords.get(node.parentId || 'center') ?? { x: doc.centerX, y: doc.centerY };
          const to = nodeCoords.get(node.id) ?? { x: 500, y: 310 };
          const theme = getColorTheme(node.colorId);
          return (
            <g key={`edge-${node.id}`}>
              <path
                d={computeBezierPath(from.x, from.y, to.x, to.y)}
                fill="none"
                stroke={theme.accent}
                strokeWidth="4"
                strokeLinecap="round"
                opacity="0.72"
              />
              <circle cx={to.x} cy={to.y} r="4.5" fill={theme.accent} />
            </g>
          );
        })}
      </svg>

      {/* Central Node */}
      <div
        role={interactive ? 'button' : undefined}
        tabIndex={interactive ? 0 : undefined}
        onPointerDown={(e) => handlePointerDown(e, 'center', doc.centerX, doc.centerY)}
        onClick={() => interactive && onSelectTarget?.({ kind: 'center' })}
        style={{
          left: `${(doc.centerX / LOGICAL_W) * 100}%`,
          top: `${(doc.centerY / LOGICAL_H) * 100}%`,
          transform: 'translate(-50%, -50%)',
          backgroundColor: centerTheme.accent,
          borderColor:
            selectedTarget?.kind === 'center' ? '#F9A43E' : 'rgba(255,255,255,0.85)',
        }}
        className={`absolute z-20 flex max-w-[230px] items-center gap-2.5 rounded-2xl border-2 px-4 py-3 text-white shadow-lg transition-shadow ${
          interactive ? 'cursor-grab active:cursor-grabbing' : ''
        } ${selectedTarget?.kind === 'center' ? 'ring-4 ring-[#F9A43E]/40' : ''}`}
      >
        {doc.centerStickerId && doc.centerStickerId !== 'none' && (
          <div className="shrink-0 rounded-xl bg-white/95 p-1 shadow-xs">
            <MindmapStickerGlyph stickerId={doc.centerStickerId} className="h-7 w-7" />
          </div>
        )}
        <div className="min-w-0">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-white/75">
            Chủ đề trung tâm
          </div>
          <div className="font-serif text-xs font-bold leading-snug sm:text-sm line-clamp-3">
            {doc.title || 'Chủ đề sơ đồ tư duy'}
          </div>
        </div>
      </div>

      {/* Editable Colored Branch Nodes */}
      {doc.nodes.map((node) => {
        const theme = getColorTheme(node.colorId);
        const nx = node.x ?? 500;
        const ny = node.y ?? 310;
        const isSelected = selectedTarget?.kind === 'node' && selectedTarget.id === node.id;
        const shapeClass =
          node.shape === 'pill'
            ? 'rounded-full px-4 py-2.5'
            : node.shape === 'card'
              ? 'rounded-lg px-3.5 py-2.5'
              : node.shape === 'dashed'
                ? 'rounded-2xl border-dashed px-3.5 py-2.5'
                : 'rounded-2xl px-3.5 py-2.5';

        return (
          <div
            key={node.id}
            role={interactive ? 'button' : undefined}
            tabIndex={interactive ? 0 : undefined}
            onPointerDown={(e) => handlePointerDown(e, 'node', nx, ny, node.id)}
            onClick={() => interactive && onSelectTarget?.({ kind: 'node', id: node.id })}
            style={{
              left: `${(nx / LOGICAL_W) * 100}%`,
              top: `${(ny / LOGICAL_H) * 100}%`,
              transform: 'translate(-50%, -50%)',
              backgroundColor: theme.bg,
              borderColor: isSelected ? '#142b36' : theme.border,
              color: theme.text,
            }}
            className={`absolute z-10 w-[178px] border-2 shadow-sm transition-shadow sm:w-[205px] ${shapeClass} ${
              interactive ? 'cursor-grab active:cursor-grabbing hover:shadow-md' : ''
            } ${isSelected ? 'z-30 ring-4 ring-[#F9A43E]/45' : ''}`}
          >
            <div className="flex items-start gap-2">
              {node.stickerId && node.stickerId !== 'none' && (
                <div className="mt-0.5 shrink-0 rounded-lg bg-white p-0.5 shadow-2xs">
                  <MindmapStickerGlyph stickerId={node.stickerId} className="h-6 w-6" />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <div
                  className="text-[11px] font-bold leading-snug sm:text-xs"
                  style={{ color: theme.accent }}
                >
                  {node.label || 'Nhánh mới'}
                </div>
                {node.detail && (
                  <p className="mt-1 text-[10px] leading-relaxed opacity-90 line-clamp-3 sm:text-[11px]">
                    {node.detail}
                  </p>
                )}
              </div>
            </div>
          </div>
        );
      })}

      {/* Floating Decorative Stickers */}
      {doc.canvasStickers.map((st) => {
        const isSelected = selectedTarget?.kind === 'sticker' && selectedTarget.id === st.id;
        return (
          <div
            key={st.id}
            role={interactive ? 'button' : undefined}
            tabIndex={interactive ? 0 : undefined}
            onPointerDown={(e) => handlePointerDown(e, 'sticker', st.x, st.y, st.id)}
            onClick={() => interactive && onSelectTarget?.({ kind: 'sticker', id: st.id })}
            style={{
              left: `${(st.x / LOGICAL_W) * 100}%`,
              top: `${(st.y / LOGICAL_H) * 100}%`,
              transform: `translate(-50%, -50%) scale(${st.scale ?? 1})`,
            }}
            className={`absolute z-20 rounded-2xl border bg-white/90 p-1.5 shadow-sm backdrop-blur-xs ${
              interactive ? 'cursor-grab active:cursor-grabbing' : ''
            } ${isSelected ? 'border-[#142b36] ring-3 ring-[#F9A43E]/50' : 'border-[#172d35]/15'}`}
          >
            <MindmapStickerGlyph stickerId={st.stickerId} className="h-9 w-9" />
          </div>
        );
      })}
    </div>
  );
}

interface MindmapStudioProps {
  initialDoc?: MindmapDocument | null;
  onPublishSuccess: () => void;
  onNotify: (msg: string) => void;
}

export function MindmapStudio({
  initialDoc,
  onPublishSuccess,
  onNotify,
}: MindmapStudioProps) {
  const [doc, setDoc] = useState<MindmapDocument>(
    () => initialDoc ?? buildTemplate('huedepnhutranh')
  );
  const [selected, setSelected] = useState<
    { kind: 'center' } | { kind: 'node'; id: string } | { kind: 'sticker'; id: string }
  >({ kind: 'node', id: doc.nodes[0]?.id ?? 'n1' });

  const [authorName, setAuthorName] = useState('');
  const [className, setClassName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showStickerTray, setShowStickerTray] = useState(false);

  const selectedNode =
    selected.kind === 'node' ? doc.nodes.find((n) => n.id === selected.id) ?? null : null;
  const selectedSticker =
    selected.kind === 'sticker'
      ? doc.canvasStickers.find((s) => s.id === selected.id) ?? null
      : null;

  const updateNode = (id: string, patch: Partial<MindmapNodeData>) => {
    setDoc((prev) => ({
      ...prev,
      nodes: prev.nodes.map((n) => (n.id === id ? { ...n, ...patch } : n)),
    }));
  };

  const handleAddNode = (parentId: string) => {
    const id = `n-${Date.now().toString(36)}`;
    const parentPos =
      parentId === 'center'
        ? { x: doc.centerX, y: doc.centerY }
        : doc.nodes.find((n) => n.id === parentId) ?? { x: 500, y: 310 };
    const angle = (doc.nodes.length * 1.15) % (Math.PI * 2);
    const nx = Math.round(
      Math.max(110, Math.min(LOGICAL_W - 110, (parentPos.x ?? 500) + Math.cos(angle) * 185))
    );
    const ny = Math.round(
      Math.max(75, Math.min(LOGICAL_H - 75, (parentPos.y ?? 310) + Math.sin(angle) * 135))
    );
    const paletteItem = MINDMAP_COLORS[doc.nodes.length % MINDMAP_COLORS.length];
    const stickerItem = MINDMAP_STICKERS[doc.nodes.length % MINDMAP_STICKERS.length];

    const newNode: MindmapNodeData = {
      id,
      parentId,
      category: 'custom',
      label: 'Nhánh ý mới',
      detail: 'Ghi chú cách hiểu, dẫn chứng hoặc câu hỏi của bạn tại đây.',
      colorId: paletteItem.id,
      stickerId: stickerItem.id,
      shape: 'rounded',
      x: nx,
      y: ny,
    };

    setDoc((prev) => ({ ...prev, nodes: [...prev.nodes, newNode] }));
    setSelected({ kind: 'node', id });
  };

  const handleDuplicateNode = (node: MindmapNodeData) => {
    const id = `n-${Date.now().toString(36)}`;
    const clone: MindmapNodeData = {
      ...node,
      id,
      label: `${node.label} (bản sao)`,
      x: Math.min(LOGICAL_W - 105, (node.x ?? 500) + 45),
      y: Math.min(LOGICAL_H - 70, (node.y ?? 310) + 45),
    };
    setDoc((prev) => ({ ...prev, nodes: [...prev.nodes, clone] }));
    setSelected({ kind: 'node', id });
  };

  const handleDeleteNode = (id: string) => {
    if (doc.nodes.length <= 1) {
      onNotify('Sơ đồ cần giữ lại ít nhất 1 nhánh nội dung.');
      return;
    }
    setDoc((prev) => ({
      ...prev,
      nodes: prev.nodes
        .filter((n) => n.id !== id)
        .map((n) => (n.parentId === id ? { ...n, parentId: 'center' } : n)),
    }));
    setSelected({ kind: 'center' });
  };

  const handleAddFloatingSticker = (stickerId: string) => {
    const id = `cs-${Date.now().toString(36)}`;
    const offset = doc.canvasStickers.length * 36;
    const item: CanvasStickerData = {
      id,
      stickerId,
      x: Math.min(LOGICAL_W - 80, 140 + (offset % 680)),
      y: Math.min(LOGICAL_H - 70, 95 + ((offset * 2) % 380)),
      scale: 1,
    };
    setDoc((prev) => ({ ...prev, canvasStickers: [...prev.canvasStickers, item] }));
    setSelected({ kind: 'sticker', id });
    setShowStickerTray(false);
  };

  const handleDeleteFloatingSticker = (id: string) => {
    setDoc((prev) => ({
      ...prev,
      canvasStickers: prev.canvasStickers.filter((s) => s.id !== id),
    }));
    setSelected({ kind: 'center' });
  };

  const handleExportSvg = () => {
    const bgTheme = CANVAS_BACKGROUNDS.find((b) => b.id === doc.canvasBg) ?? CANVAS_BACKGROUNDS[0];
    const esc = (s: string) =>
      s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

    const posMap = new Map<string, { x: number; y: number }>();
    posMap.set('center', { x: doc.centerX, y: doc.centerY });
    doc.nodes.forEach((n) => posMap.set(n.id, { x: n.x ?? 500, y: n.y ?? 310 }));

    const edgesSvg = doc.nodes
      .map((n) => {
        const from = posMap.get(n.parentId || 'center') ?? { x: doc.centerX, y: doc.centerY };
        const to = posMap.get(n.id) ?? { x: 500, y: 310 };
        const t = getColorTheme(n.colorId);
        return `<path d="${computeBezierPath(from.x, from.y, to.x, to.y)}" fill="none" stroke="${t.accent}" stroke-width="4" stroke-linecap="round" opacity="0.75"/>`;
      })
      .join('');

    const nodesSvg = doc.nodes
      .map((n) => {
        const t = getColorTheme(n.colorId);
        const x = (n.x ?? 500) - 96;
        const y = (n.y ?? 310) - 38;
        return `<g transform="translate(${x},${y})">
          <rect width="192" height="76" rx="14" fill="${t.bg}" stroke="${t.border}" stroke-width="2.2"/>
          <text x="14" y="24" font-family="sans-serif" font-size="12" font-weight="700" fill="${t.accent}">${esc(n.label.slice(0, 26))}</text>
          <text x="14" y="44" font-family="sans-serif" font-size="10" fill="${t.text}">${esc(n.detail.slice(0, 32))}</text>
          <text x="14" y="60" font-family="sans-serif" font-size="10" fill="${t.text}">${esc(n.detail.slice(32, 64))}</text>
        </g>`;
      })
      .join('');

    const cTheme = getColorTheme(doc.centerColorId);
    const centerSvg = `<g transform="translate(${doc.centerX - 108},${doc.centerY - 36})">
      <rect width="216" height="72" rx="16" fill="${cTheme.accent}" stroke="#ffffff" stroke-width="2.5"/>
      <text x="108" y="40" text-anchor="middle" font-family="serif" font-size="14" font-weight="700" fill="#ffffff">${esc(doc.title.slice(0, 28))}</text>
    </g>`;

    const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="620" viewBox="0 0 1000 620">
      <rect width="1000" height="620" fill="${bgTheme.bg}"/>
      ${edgesSvg}
      ${nodesSvg}
      ${centerSvg}
    </svg>`;

    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `so-do-tu-duy-ntt.svg`;
    a.click();
    URL.revokeObjectURL(url);
    onNotify('Đã tải về tệp Sơ đồ tư duy SVG!');
  };

  const handlePublish = async (e: FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !className.trim() || !doc.title.trim()) {
      onNotify('Vui lòng nhập họ tên, lớp và tiêu đề trung tâm của sơ đồ.');
      return;
    }

    const book = HERITAGE_ITEMS.find((b) => b.id === doc.bookId) ?? HERITAGE_ITEMS[0];
    const summaryText = doc.nodes
      .slice(0, 3)
      .map((n) => n.label)
      .filter(Boolean)
      .join(' · ');

    setSubmitting(true);
    try {
      const resp = await fetch('/api/creations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'mindmap',
          title: doc.title.trim(),
          authorName: authorName.trim(),
          className: className.trim(),
          bookId: book.id,
          bookTitle: book.bookTitle,
          summary: `Sơ đồ ${doc.nodes.length} nhánh: ${summaryText}`.slice(0, 180),
          mindmapNodes: doc.nodes,
          centerColorId: doc.centerColorId,
          centerStickerId: doc.centerStickerId,
          centerX: doc.centerX,
          centerY: doc.centerY,
          canvasBg: doc.canvasBg,
          canvasStickers: doc.canvasStickers,
        }),
      });
      if (!resp.ok) {
        onNotify('Không thể đăng tải Sơ đồ tư duy.');
        return;
      }
      onPublishSuccess();
      onNotify('Đã đăng Sơ đồ tư duy đa màu & Sticker lên Kho Tri Thức!');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handlePublish}
      className="mt-8 rounded-3xl border border-[#172d35]/15 bg-[#fbf9f5] p-5 shadow-xs sm:p-6"
    >
      {/* Top Studio Header + Quick Template Switcher */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#172d35]/12 pb-4 lg:flex-row lg:items-center">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-[#142b36]">
            Xưởng thiết kế Sơ đồ tư duy tự do · Đa sắc &amp; Sticker
          </h3>
          <p className="mt-1 text-xs text-[#4f5d59]">
            Kéo thả tự do các nhánh và sticker trên bảng vẽ, nhấn vào bất kỳ nhánh nào để đổi màu sắc, hình dáng, nhánh cha và nội dung theo cách hiểu riêng của bạn.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-[11px] font-semibold text-[#5c7068]">Mẫu nhanh:</span>
          <button
            type="button"
            onClick={() => {
              const t = buildTemplate('huedepnhutranh');
              setDoc(t);
              setSelected({ kind: 'node', id: t.nodes[0].id });
            }}
            className="rounded-full border border-[#8C6E3B]/35 bg-[#FAF3E1] px-3 py-1.5 text-[11px] font-semibold text-[#6F5323] hover:bg-[#f2e6c8]"
          >
            Huế đẹp như tranh
          </button>
          <button
            type="button"
            onClick={() => {
              const t = buildTemplate('hueconlaivoidisan');
              setDoc(t);
              setSelected({ kind: 'node', id: t.nodes[0].id });
            }}
            className="rounded-full border border-[#2E5B50]/35 bg-[#EBF4F0] px-3 py-1.5 text-[11px] font-semibold text-[#1E493D] hover:bg-[#daeae2]"
          >
            Huế còn lại với di sản
          </button>
          <button
            type="button"
            onClick={() => {
              const t = buildTemplate('thienmu');
              setDoc(t);
              setSelected({ kind: 'node', id: t.nodes[0].id });
            }}
            className="rounded-full border border-[#1E4352]/30 bg-[#EEF5F8] px-3 py-1.5 text-[11px] font-semibold text-[#1E4352] hover:bg-[#dceaf0]"
          >
            Chùa Thiên Mụ
          </button>
          <button
            type="button"
            onClick={() => {
              const t = buildTemplate('loicachaungoc');
              setDoc(t);
              setSelected({ kind: 'node', id: t.nodes[0].id });
            }}
            className="rounded-full border border-[#6B2D5C]/30 bg-[#F6ECF4] px-3 py-1.5 text-[11px] font-semibold text-[#6B2D5C] hover:bg-[#ecdaea]"
          >
            Lời ca châu ngọc
          </button>
          <button
            type="button"
            onClick={() => {
              const t = buildTemplate('dangvanhoa');
              setDoc(t);
              setSelected({ kind: 'node', id: t.nodes[0].id });
            }}
            className="rounded-full border border-[#8d5228]/30 bg-[#faf1e3] px-3 py-1.5 text-[11px] font-semibold text-[#7a471f] hover:bg-[#f2e2c8]"
          >
            Đặng Văn Hòa
          </button>
          <button
            type="button"
            onClick={() => {
              const t = buildTemplate('blank');
              setDoc(t);
              setSelected({ kind: 'center' });
            }}
            className="rounded-full border border-[#172d35]/20 bg-white px-3 py-1.5 text-[11px] font-semibold text-[#142b36] hover:bg-[#f1ede4]"
          >
            Sơ đồ tự do
          </button>
        </div>
      </div>

      {/* Interactive Toolbar */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 rounded-2xl border border-[#172d35]/12 bg-white p-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleAddNode('center')}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#142b36] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#234554]"
          >
            <Plus className="h-3.5 w-3.5" />
            Thêm nhánh mới
          </button>
          <button
            type="button"
            onClick={() =>
              handleAddNode(selected.kind === 'node' ? selected.id : 'center')
            }
            className="inline-flex items-center gap-1.5 rounded-full bg-[#6B2D5C] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#542148]"
          >
            <GitFork className="h-3.5 w-3.5" />
            Thêm nhánh con
          </button>
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowStickerTray((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#b78c50]/60 bg-[#FEF9E7] px-3.5 py-2 text-xs font-semibold text-[#784b0f] hover:bg-[#faecc3]"
            >
              <Sticker className="h-3.5 w-3.5" />
              Gắn Sticker tự do
            </button>
            {showStickerTray && (
              <div className="absolute top-11 left-0 z-40 w-[290px] rounded-2xl border border-[#172d35]/20 bg-white p-3 shadow-xl">
                <div className="mb-2 text-[11px] font-bold text-[#142b36]">
                  Chọn Sticker thả lên bảng vẽ:
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {MINDMAP_STICKERS.map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      title={st.label}
                      onClick={() => handleAddFloatingSticker(st.id)}
                      className="flex flex-col items-center rounded-xl border border-transparent p-1.5 hover:border-[#b78c50] hover:bg-[#FAF5E8]"
                    >
                      <MindmapStickerGlyph stickerId={st.id} className="h-7 w-7" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setDoc((prev) => autoArrangeRadial(prev))}
            className="inline-flex items-center gap-1 rounded-full border border-[#172d35]/15 bg-[#faf8f4] px-3 py-1.5 text-[11px] font-semibold text-[#142b36] hover:bg-[#efeae0]"
          >
            <Compass className="h-3.5 w-3.5" />
            Xếp tỏa tròn
          </button>
          <button
            type="button"
            onClick={() => setDoc((prev) => autoArrangeTwoSides(prev))}
            className="inline-flex items-center gap-1 rounded-full border border-[#172d35]/15 bg-[#faf8f4] px-3 py-1.5 text-[11px] font-semibold text-[#142b36] hover:bg-[#efeae0]"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Xếp cây 2 bên
          </button>
          <div className="flex items-center gap-1 rounded-full border border-[#172d35]/12 bg-[#faf8f4] px-2.5 py-1">
            <span className="text-[10px] font-semibold text-[#5c7068]">Nền:</span>
            {CANVAS_BACKGROUNDS.map((bg) => (
              <button
                key={bg.id}
                type="button"
                title={bg.name}
                aria-label={`Chọn màu nền ${bg.name}`}
                onClick={() => setDoc((prev) => ({ ...prev, canvasBg: bg.id }))}
                style={{ backgroundColor: bg.bg }}
                className={`h-5 w-5 rounded-full border ${
                  doc.canvasBg === bg.id
                    ? 'border-[#142b36] ring-2 ring-[#142b36]/30'
                    : 'border-[#172d35]/25'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={handleExportSvg}
            className="inline-flex items-center gap-1 rounded-full border border-[#172d35]/20 bg-white px-3 py-1.5 text-[11px] font-semibold text-[#142b36] hover:bg-[#f1ede4]"
          >
            <Download className="h-3.5 w-3.5" />
            Tải ảnh SVG
          </button>
        </div>
      </div>

      {/* Main Two-Column Mindmap Sandbox: Canvas (Left) + Inspector & Publish (Right) */}
      <div className="mt-4 grid items-start gap-5 lg:grid-cols-[1.52fr_0.88fr]">
        <div>
          <MindmapCanvasView
            doc={doc}
            interactive
            selectedTarget={selected}
            onSelectTarget={setSelected}
            onMoveCenter={(x, y) => setDoc((prev) => ({ ...prev, centerX: x, centerY: y }))}
            onMoveNode={(id, x, y) => updateNode(id, { x, y })}
            onMoveSticker={(id, x, y) =>
              setDoc((prev) => ({
                ...prev,
                canvasStickers: prev.canvasStickers.map((s) =>
                  s.id === id ? { ...s, x, y } : s
                ),
              }))
            }
          />
          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#5c7068]">
            <span>
              Đang có <strong className="text-[#142b36] tabular-nums">{doc.nodes.length}</strong> nhánh
              &amp; <strong className="text-[#142b36] tabular-nums">{doc.canvasStickers.length}</strong> sticker tự do · Kéo thả trực tiếp để sắp xếp bố cục.
            </span>
          </div>
        </div>

        {/* Right Inspector & Submission Panel */}
        <div className="space-y-4">
          {/* Active Element Editor */}
          <div className="rounded-2xl border border-[#172d35]/15 bg-white p-4 shadow-xs">
            {selected.kind === 'center' && (
              <div className="space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-[#6B2D5C]">
                  Chỉnh sửa Chủ đề trung tâm
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#142b36]">
                    Tên chủ đề chính
                  </label>
                  <input
                    type="text"
                    value={doc.title}
                    onChange={(e) => setDoc((prev) => ({ ...prev, title: e.target.value }))}
                    className="mt-1 w-full rounded-xl border border-[#172d35]/20 bg-[#faf8f4] px-3 py-2 text-xs text-[#142b36]"
                  />
                </div>
                <div>
                  <div className="mb-1.5 text-[11px] font-semibold text-[#142b36]">
                    Màu khung trung tâm
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {MINDMAP_COLORS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        title={c.name}
                        onClick={() => setDoc((prev) => ({ ...prev, centerColorId: c.id }))}
                        style={{ backgroundColor: c.accent }}
                        className={`h-6 w-6 rounded-full border-2 ${
                          doc.centerColorId === c.id
                            ? 'border-[#142b36] scale-110'
                            : 'border-white shadow-xs'
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <div>
                  <div className="mb-1.5 text-[11px] font-semibold text-[#142b36]">
                    Sticker trung tâm
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {MINDMAP_STICKERS.map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        title={st.label}
                        onClick={() => setDoc((prev) => ({ ...prev, centerStickerId: st.id }))}
                        className={`flex items-center justify-center rounded-xl border p-1.5 ${
                          doc.centerStickerId === st.id
                            ? 'border-[#142b36] bg-[#FAF5E8]'
                            : 'border-transparent hover:bg-[#f4efe4]'
                        }`}
                      >
                        <MindmapStickerGlyph stickerId={st.id} className="h-6 w-6" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {selectedNode && (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#1E4352]">
                    Tùy chỉnh nhánh đang chọn
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      title="Nhân bản nhánh"
                      onClick={() => handleDuplicateNode(selectedNode)}
                      className="grid h-7 w-7 place-items-center rounded-full border border-[#172d35]/15 text-[#142b36] hover:bg-[#f1ede4]"
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      title="Xóa nhánh"
                      onClick={() => handleDeleteNode(selectedNode.id)}
                      className="grid h-7 w-7 place-items-center rounded-full border border-[#BC2C29]/25 text-[#BC2C29] hover:bg-[#FDF2F0]"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#142b36]">
                    Tiêu đề nhánh
                  </label>
                  <input
                    type="text"
                    value={selectedNode.label}
                    onChange={(e) => updateNode(selectedNode.id, { label: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#172d35]/20 bg-[#faf8f4] px-3 py-2 text-xs font-semibold text-[#142b36]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-[#142b36]">
                    Diễn giải theo cách hiểu của bạn
                  </label>
                  <textarea
                    rows={3}
                    value={selectedNode.detail}
                    onChange={(e) => updateNode(selectedNode.id, { detail: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#172d35]/20 bg-[#faf8f4] p-2.5 text-xs leading-relaxed text-[#142b36]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-semibold text-[#142b36]">
                      Nối từ nhánh
                    </label>
                    <select
                      value={selectedNode.parentId || 'center'}
                      onChange={(e) => updateNode(selectedNode.id, { parentId: e.target.value })}
                      className="mt-1 w-full rounded-xl border border-[#172d35]/20 bg-[#faf8f4] px-2.5 py-1.5 text-[11px] text-[#142b36]"
                    >
                      <option value="center">Chủ đề trung tâm</option>
                      {doc.nodes
                        .filter((n) => n.id !== selectedNode.id)
                        .map((n) => (
                          <option key={n.id} value={n.id}>
                            {n.label.slice(0, 26)}
                          </option>
                        ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-[#142b36]">
                      Hình dáng thẻ
                    </label>
                    <select
                      value={selectedNode.shape || 'rounded'}
                      onChange={(e) =>
                        updateNode(selectedNode.id, {
                          shape: e.target.value as MindmapNodeShape,
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-[#172d35]/20 bg-[#faf8f4] px-2.5 py-1.5 text-[11px] text-[#142b36]"
                    >
                      <option value="rounded">Bo tròn mềm</option>
                      <option value="card">Thẻ giấy Huế</option>
                      <option value="pill">Viên nhộng</option>
                      <option value="dashed">Khung nét đứt</option>
                    </select>
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 text-[11px] font-semibold text-[#142b36]">
                    Bảng màu nhánh đa sắc
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {MINDMAP_COLORS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        title={c.name}
                        onClick={() => updateNode(selectedNode.id, { colorId: c.id })}
                        style={{ backgroundColor: c.accent }}
                        className={`h-6 w-6 rounded-full border-2 transition-transform ${
                          selectedNode.colorId === c.id
                            ? 'scale-110 border-[#142b36] ring-2 ring-[#F9A43E]/60'
                            : 'border-white shadow-xs'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-[#142b36]">
                    <span>Sticker gắn nhánh</span>
                    <button
                      type="button"
                      onClick={() => updateNode(selectedNode.id, { stickerId: 'none' })}
                      className="text-[10px] font-medium text-[#5c7068] hover:text-[#BC2C29]"
                    >
                      Bỏ sticker
                    </button>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {MINDMAP_STICKERS.map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        title={st.label}
                        onClick={() => updateNode(selectedNode.id, { stickerId: st.id })}
                        className={`flex items-center justify-center rounded-xl border p-1.5 ${
                          selectedNode.stickerId === st.id
                            ? 'border-[#142b36] bg-[#FAF5E8]'
                            : 'border-transparent hover:bg-[#f4efe4]'
                        }`}
                      >
                        <MindmapStickerGlyph stickerId={st.id} className="h-6 w-6" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {selectedSticker && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#8d5228]">
                    Sticker trang trí tự do
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDeleteFloatingSticker(selectedSticker.id)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#BC2C29]/25 px-2.5 py-1 text-[11px] font-semibold text-[#BC2C29] hover:bg-[#FDF2F0]"
                  >
                    <Trash2 className="h-3 w-3" />
                    Xóa
                  </button>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#142b36]">
                    Kích thước Sticker: {Math.round((selectedSticker.scale ?? 1) * 100)}%
                  </label>
                  <input
                    type="range"
                    min="0.7"
                    max="1.7"
                    step="0.1"
                    value={selectedSticker.scale ?? 1}
                    onChange={(e) => {
                      const val = Number(e.target.value);
                      setDoc((prev) => ({
                        ...prev,
                        canvasStickers: prev.canvasStickers.map((s) =>
                          s.id === selectedSticker.id ? { ...s, scale: val } : s
                        ),
                      }));
                    }}
                    className="mt-1.5 w-full accent-[#6B2D5C]"
                  />
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {MINDMAP_STICKERS.map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      title={st.label}
                      onClick={() =>
                        setDoc((prev) => ({
                          ...prev,
                          canvasStickers: prev.canvasStickers.map((s) =>
                            s.id === selectedSticker.id ? { ...s, stickerId: st.id } : s
                          ),
                        }))
                      }
                      className={`flex items-center justify-center rounded-xl border p-1.5 ${
                        selectedSticker.stickerId === st.id
                          ? 'border-[#142b36] bg-[#FAF5E8]'
                          : 'border-transparent hover:bg-[#f4efe4]'
                      }`}
                    >
                      <MindmapStickerGlyph stickerId={st.id} className="h-6 w-6" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Publish Card */}
          <div className="rounded-2xl border border-[#172d35]/15 bg-white p-4 shadow-xs space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-[#142b36]">
              Lưu &amp; Chia sẻ lên Kho Tri Thức
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Họ và tên tác giả"
                className="rounded-xl border border-[#172d35]/20 bg-[#faf8f4] px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={className}
                onChange={(e) => setClassName(e.target.value)}
                placeholder="Lớp (VD: 10A4)"
                className="rounded-xl border border-[#172d35]/20 bg-[#faf8f4] px-3 py-2 text-xs"
              />
            </div>

            <select
              value={doc.bookId}
              onChange={(e) => setDoc((prev) => ({ ...prev, bookId: e.target.value }))}
              className="w-full rounded-xl border border-[#172d35]/20 bg-[#faf8f4] px-3 py-2 text-xs"
            >
              {HERITAGE_ITEMS.map((b) => (
                <option key={b.id} value={b.id}>
                  [{b.libCode}] {b.bookTitle}
                </option>
              ))}
            </select>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#142b36] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#234554] disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5" />
              {submitting ? 'Đang đăng tải...' : 'Đăng Sơ đồ tư duy lên Kho Tri Thức'}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
