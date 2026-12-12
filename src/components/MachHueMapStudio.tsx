import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import L from 'leaflet';
import { QRCodeSVG } from 'qrcode.react';
import {
  MapPin,
  Route,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Send,
  Compass,
  BookMarked,
  Quote,
  Sparkles,
} from 'lucide-react';
import { HERITAGE_ITEMS } from '../data/heritageData';
import { MINDMAP_STICKERS, MindmapStickerGlyph } from './MindmapStickers';

export type HeritageGroupType = 'vat-the' | 'phi-vat-the' | 'tu-lieu';

export interface MachHuePoint {
  id: string;
  name: string;
  ward: string;
  group: HeritageGroupType;
  coords: [number, number];
  stickerId: string;
  researchContent: string;
  highlightValue: string;
  readerPerspective: string;
  citation: string;
  qrUrl: string;
}

export interface MachHueMapDocument {
  routeName: string;
  themeDesc: string;
  selectedIds: string[];
  points: MachHuePoint[];
}

const GROUP_META: Record<
  HeritageGroupType,
  { label: string; color: string; bg: string; border: string }
> = {
  'vat-the': {
    label: 'Di sản vật thể',
    color: '#8C1D14',
    bg: '#FDF2F0',
    border: '#D99B95',
  },
  'phi-vat-the': {
    label: 'Di sản phi vật thể',
    color: '#6B2D5C',
    bg: '#F8EFF6',
    border: '#CE9FC3',
  },
  'tu-lieu': {
    label: 'Di sản tư liệu',
    color: '#143B4D',
    bg: '#EEF5F8',
    border: '#8DB3C4',
  },
};

export const INITIAL_MACH_HUE_POINTS: MachHuePoint[] = [
  {
    id: 'mh-kinhthanh',
    name: 'Kinh thành Huế & Điện Thái Hòa',
    ward: 'Phường Phú Xuân, Thành phố Huế',
    group: 'vat-the',
    coords: [16.4697, 107.5778],
    stickerId: 'pavilion',
    researchContent:
      'Quần thể kiến trúc phòng thủ và hành chính trung tâm của triều Nguyễn (khởi xây 1805), tổ chức theo quy hoạch 3 vòng thành kết hợp triết lý phong thủy sông Hương – núi Ngự.',
    highlightValue:
      'Biểu tượng đỉnh cao của nghệ thuật quy hoạch đô thị cung đình Việt Nam, nơi kết tinh kỹ thuật xây dựng thành quách Vauban hòa quyện cảnh quan tự nhiên.',
    readerPerspective:
      'Không gian Đại Nội không chỉ là di tích quá khứ mà cần được đọc như một “bài học sống” về quy hoạch thích ứng khí hậu và bảo tồn vùng lõi đô thị.',
    citation: 'TS. Phan Thanh Hải, “Huế còn lại với di sản”, NXB Hà Nội (Chuyên đề Kiến trúc cung đình).',
    qrUrl: 'https://thuvienntt.hue.edu.vn/di-san/kinh-thanh-hue?code=NTT-HUE-DT04',
  },
  {
    id: 'mh-tulieu-han-nom',
    name: 'Không gian Châu bản, Mộc bản & Quốc Tử Giám',
    ward: 'Phường Phú Xuân, Thành phố Huế',
    group: 'tu-lieu',
    coords: [16.4735, 107.5812],
    stickerId: 'book',
    researchContent:
      'Kho tàng Di sản Tư liệu Thế giới gồm Châu bản triều Nguyễn, Mộc bản triều Nguyễn và hệ thống văn bia Ngự chế, bia Tiến sĩ tại Quốc Tử Giám – Văn Miếu Huế.',
    highlightValue:
      'Lưu giữ bằng chứng lịch sử xác thực về chủ quyền biển đảo, tổ chức giáo dục khoa cử, chính sách trị thủy và đời sống văn hóa dưới triều Nguyễn.',
    readerPerspective:
      'Số hóa tư liệu Hán Nôm kết hợp dịch thuật song ngữ và gắn QR tại điểm di tích sẽ giúp học sinh THPT đọc hiểu trực tiếp thay vì e ngại rào cản chữ cổ.',
    citation: 'TS. Phan Thanh Hải, “Huế còn lại với di sản”, NXB Hà Nội (Chuyên đề Di sản tư liệu & Hán Nôm).',
    qrUrl: 'https://thuvienntt.hue.edu.vn/di-san/tu-lieu-han-nom?code=NTT-HUE-DT04',
  },
  {
    id: 'mh-thienmu',
    name: 'Chùa Thiên Mụ – Đồi Hà Khê',
    ward: 'Phường Kim Long, Thành phố Huế',
    group: 'vat-the',
    coords: [16.4533, 107.5453],
    stickerId: 'river',
    researchContent:
      'Ngôi quốc tự khởi lập năm 1601 thời chúa Nguyễn Hoàng, mang giá trị nổi bật về kiến trúc tháp Phước Duyên, Đại Hồng Chung và bia Ngự kiến Thiên Mụ tự.',
    highlightValue:
      'Điểm hội tụ giữa Phật giáo Đàng Trong, nghệ thuật tạo hình cung đình và cảnh quan đôi bờ sông Hương.',
    readerPerspective:
      'Đọc sách khảo cứu giúp em nhận ra từng bậc cấp, trụ biểu và nội tự đều mang dụng ý nối con người với dòng sông và thiên nhiên xứ Huế.',
    citation: 'TS. Phan Thanh Hải, “Huế còn lại với di sản”, NXB Hà Nội · Đối chiếu Hà Xuân Dương.',
    qrUrl: 'https://thuvienntt.hue.edu.vn/di-san/chua-thien-mu?code=NTT-HUE-DT03',
  },
  {
    id: 'mh-cahue',
    name: 'Không gian Nhã nhạc & Ca Huế Sông Hương',
    ward: 'Phường Thuận Hóa, Thành phố Huế',
    group: 'phi-vat-the',
    coords: [16.4698, 107.5888],
    stickerId: 'lute',
    researchContent:
      'Hai dòng âm nhạc truyền thống tiêu biểu được vinh danh di sản văn hóa phi vật thể: Nhã nhạc cung đình bác học và Ca Huế thính phòng – dân gian trên sông Hương.',
    highlightValue:
      'Kết tinh hệ thống làn điệu phong phú (Nam bình, Nam ai, Tứ đại cảnh, Đăng đàn cung…) gắn liền với tên tuổi nhiều nghệ nhân và soạn giả Cố đô.',
    readerPerspective:
      'Cần phân biệt trải nghiệm Ca Huế chuẩn mực với dịch vụ du lịch đơn thuần để giữ nguyên sự thanh tao và chiều sâu thi ca trong từng lời ca.',
    citation: 'TS. Phan Thanh Hải, “Huế còn lại với di sản”, NXB Hà Nội (Chuyên đề Văn hóa phi vật thể).',
    qrUrl: 'https://thuvienntt.hue.edu.vn/di-san/ca-hue-song-huong?code=NTT-HUE-VH02',
  },
  {
    id: 'mh-honchen',
    name: 'Điện Huệ Nam (Hòn Chén) & Tín ngưỡng Mẫu',
    ward: 'Phường Thủy Xuân, Thành phố Huế',
    group: 'phi-vat-the',
    coords: [16.4252, 107.5471],
    stickerId: 'lantern',
    researchContent:
      'Không gian thờ Thánh Mẫu Thiên Y A Na gắn với quá trình giao lưu văn hóa Việt – Chăm bên ngã ba Tuần sông Hương và Lễ hội Điện Hòn Chén tháng Ba, tháng Bảy âm lịch.',
    highlightValue:
      'Minh chứng sống động cho sự dung hợp tín ngưỡng dân gian, thực hành Tín ngưỡng thờ Mẫu Tam phủ và đời sống tinh thần cộng đồng.',
    readerPerspective:
      'Lễ hội truyền thống là cầu nối ký ức cộng đồng, đòi hỏi cách tổ chức văn minh và bảo vệ môi trường dòng sông Hương.',
    citation: 'TS. Phan Thanh Hải, “Huế còn lại với di sản”, NXB Hà Nội (Chuyên đề Tín ngưỡng & Tôn giáo).',
    qrUrl: 'https://thuvienntt.hue.edu.vn/di-san/dien-hon-chen?code=NTT-HUE-DT04',
  },
  {
    id: 'mh-thuyxuan',
    name: 'Làng hương Thủy Xuân & Không gian Đàn Nam Giao',
    ward: 'Phường Thủy Xuân, Thành phố Huế',
    group: 'phi-vat-the',
    coords: [16.4408, 107.5612],
    stickerId: 'lotus',
    researchContent:
      'Nghề làm hương trầm truyền thống lâu đời dưới chân đồi Vọng Cảnh, gắn kết với không gian tâm linh – lễ tế của vùng Nam Kinh thành Huế.',
    highlightValue:
      'Lưu giữ bí quyết phối trộn thảo mộc, trầm quế tự nhiên và sinh kế văn hóa bền vững của nghệ nhân địa phương.',
    readerPerspective:
      'Khi du khách trẻ tìm đến chụp ảnh sắc màu chân hương, thẻ QR kể chuyện nghề từ sách khảo cứu giúp lan tỏa đúng giá trị tinh hoa thủ công.',
    citation: 'TS. Phan Thanh Hải, “Huế còn lại với di sản”, NXB Hà Nội (Chuyên đề Bảo tồn & Phát huy di sản).',
    qrUrl: 'https://thuvienntt.hue.edu.vn/di-san/lang-huong-thuy-xuan?code=NTT-HUE-DT04',
  },
];

export const ROUTE_PRESETS: Array<{
  id: string;
  routeName: string;
  themeDesc: string;
  selectedIds: string[];
}> = [
  {
    id: 'cung-dinh-tu-lieu',
    routeName: 'Mạch 01 · Kinh đô – Kiến trúc & Tư liệu Hán Nôm',
    themeDesc:
      'Kết nối dấu ấn kiến trúc cung đình với kho tàng Châu bản, Mộc bản và văn bia cổ để hiểu chiều sâu lịch sử Cố đô.',
    selectedIds: ['mh-kinhthanh', 'mh-tulieu-han-nom', 'mh-thienmu'],
  },
  {
    id: 'song-huong-phi-vat-the',
    routeName: 'Mạch 02 · Sông Hương – Âm nhạc, Tín ngưỡng & Làng nghề',
    themeDesc:
      'Hành trình dọc dòng Hương nối liền cổ tự Thiên Mụ, không gian Ca Huế – Nhã nhạc, tín ngưỡng Điện Hòn Chén và làng hương Thủy Xuân.',
    selectedIds: ['mh-thienmu', 'mh-cahue', 'mh-honchen', 'mh-thuyxuan'],
  },
  {
    id: 'bao-ton-toan-dien',
    routeName: 'Mạch 03 · Toàn cảnh Di sản Huế – Quá khứ chạm Hiện tại',
    themeDesc:
      'Xâu chuỗi đủ 3 nhóm di sản vật thể, phi vật thể và tư liệu để nhìn nhận bài toán bảo tồn thích ứng tại Thành phố Huế hôm nay.',
    selectedIds: [
      'mh-kinhthanh',
      'mh-tulieu-han-nom',
      'mh-cahue',
      'mh-thuyxuan',
    ],
  },
];

interface MachHueLeafletViewProps {
  points: MachHuePoint[];
  selectedIds: string[];
  activePointId: string;
  onSelectPoint: (id: string) => void;
  heightClass?: string;
}

export function MachHueLeafletView({
  points,
  selectedIds,
  activePointId,
  onSelectPoint,
  heightClass = 'h-[430px]',
}: MachHueLeafletViewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || mapRef.current) return;

    const map = L.map(el, { scrollWheelZoom: false }).setView([16.456, 107.568], 12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap · Mạch Huế Map',
    }).addTo(map);

    const group = L.layerGroup().addTo(map);
    mapRef.current = map;
    layerGroupRef.current = group;

    const raf = requestAnimationFrame(() => map.invalidateSize({ animate: false }));
    return () => {
      cancelAnimationFrame(raf);
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    // Draw connected route polyline in exact order of selectedIds
    const routePoints = selectedIds
      .map((id) => points.find((p) => p.id === id))
      .filter((p): p is MachHuePoint => Boolean(p));

    if (routePoints.length >= 2) {
      L.polyline(
        routePoints.map((p) => p.coords),
        {
          color: '#6B2D5C',
          weight: 4,
          opacity: 0.82,
          dashArray: '8 6',
        }
      ).addTo(group);
    }

    // Draw markers for all heritage points
    points.forEach((pt) => {
      const routeOrder = selectedIds.indexOf(pt.id);
      const inRoute = routeOrder !== -1;
      const isActive = pt.id === activePointId;
      const meta = GROUP_META[pt.group];

      const badgeLabel = inRoute ? String(routeOrder + 1) : '·';
      const icon = L.divIcon({
        className: '',
        html: `<div style="
          width:${isActive ? 36 : 30}px;
          height:${isActive ? 36 : 30}px;
          border-radius:9999px;
          background:${inRoute ? meta.color : '#f5f1e8'};
          color:${inRoute ? '#ffffff' : meta.color};
          border:${isActive ? '3px solid #F9A43E' : `2.5px solid ${meta.color}`};
          display:flex;
          align-items:center;
          justify-content:center;
          font-weight:800;
          font-size:12px;
          box-shadow:0 6px 16px rgba(20,43,54,0.28);
          transform:translate(-50%,-50%);
        ">${badgeLabel}</div>`,
        iconSize: [36, 36],
        iconAnchor: [0, 0],
      });

      const marker = L.marker(pt.coords, { icon }).addTo(group);
      marker.bindTooltip(`${pt.name} (${meta.label})`, { direction: 'top', offset: [0, -14] });
      marker.on('click', () => onSelectPoint(pt.id));
    });
  }, [points, selectedIds, activePointId, onSelectPoint]);

  return (
    <div
      ref={containerRef}
      className={`w-full overflow-hidden rounded-2xl border border-[#172d35]/15 ${heightClass}`}
      aria-label="Bản đồ Mạch Huế Map tương tác"
    />
  );
}

interface MachHueMapStudioProps {
  initialDoc?: MachHueMapDocument | null;
  onPublishSuccess: () => void;
  onNotify: (msg: string) => void;
}

export function MachHueMapStudio({
  initialDoc,
  onPublishSuccess,
  onNotify,
}: MachHueMapStudioProps) {
  const [routeName, setRouteName] = useState(
    initialDoc?.routeName ?? ROUTE_PRESETS[0].routeName
  );
  const [themeDesc, setThemeDesc] = useState(
    initialDoc?.themeDesc ?? ROUTE_PRESETS[0].themeDesc
  );
  const [points, setPoints] = useState<MachHuePoint[]>(
    initialDoc?.points ?? INITIAL_MACH_HUE_POINTS
  );
  const [selectedIds, setSelectedIds] = useState<string[]>(
    initialDoc?.selectedIds ?? ROUTE_PRESETS[0].selectedIds
  );
  const [activePointId, setActivePointId] = useState<string>(
    initialDoc?.selectedIds?.[0] ?? INITIAL_MACH_HUE_POINTS[0].id
  );
  const [groupFilter, setGroupFilter] = useState<'all' | HeritageGroupType>('all');

  const [authorName, setAuthorName] = useState('');
  const [className, setClassName] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const activePoint = useMemo(
    () => points.find((p) => p.id === activePointId) ?? points[0],
    [points, activePointId]
  );

  const visiblePoints = useMemo(
    () =>
      points.filter((p) => groupFilter === 'all' || p.group === groupFilter),
    [points, groupFilter]
  );

  const orderedRoutePoints = useMemo(
    () =>
      selectedIds
        .map((id) => points.find((p) => p.id === id))
        .filter((p): p is MachHuePoint => Boolean(p)),
    [selectedIds, points]
  );

  const togglePointInRoute = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const movePointInRoute = (id: string, dir: -1 | 1) => {
    setSelectedIds((prev) => {
      const idx = prev.indexOf(id);
      if (idx === -1) return prev;
      const target = idx + dir;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      const [removed] = copy.splice(idx, 1);
      copy.splice(target, 0, removed);
      return copy;
    });
  };

  const updateActivePoint = (patch: Partial<MachHuePoint>) => {
    if (!activePoint) return;
    setPoints((prev) =>
      prev.map((p) => (p.id === activePoint.id ? { ...p, ...patch } : p))
    );
  };

  const handleAddCustomPoint = () => {
    const id = `mh-custom-${Date.now().toString(36)}`;
    const offsetLat = ((points.length % 5) - 2) * 0.0065;
    const offsetLng = ((points.length % 4) - 1.5) * 0.008;
    const newPt: MachHuePoint = {
      id,
      name: 'Điểm dấu ấn di sản mới',
      ward: 'Phường Phú Xuân, Thành phố Huế',
      group: groupFilter === 'all' ? 'vat-the' : groupFilter,
      coords: [Number((16.464 + offsetLat).toFixed(4)), Number((107.579 + offsetLng).toFixed(4))],
      stickerId: 'compass',
      researchContent:
        'Tóm tắt nội dung khảo cứu từ chuyên đề trong sách “Huế còn lại với di sản” (TS. Phan Thanh Hải).',
      highlightValue: 'Nêu bật giá trị lịch sử, kiến trúc, nghệ thuật hoặc tư liệu của điểm di sản.',
      readerPerspective: 'Góc nhìn phản biện và đề xuất bảo tồn của cá nhân học sinh NTT.',
      citation: 'TS. Phan Thanh Hải, “Huế còn lại với di sản”, NXB Hà Nội.',
      qrUrl: 'https://thuvienntt.hue.edu.vn/di-san/hue-con-lai-voi-di-san?code=NTT-HUE-DT04',
    };
    setPoints((prev) => [...prev, newPt]);
    setSelectedIds((prev) => [...prev, id]);
    setActivePointId(id);
    onNotify('Đã thêm một điểm di sản mới vào Mạch Huế Map!');
  };

  const handleDeleteCustomPoint = (id: string) => {
    if (points.length <= 2) {
      onNotify('Bản đồ cần tối thiểu 2 điểm di sản để tạo mạch nối.');
      return;
    }
    setPoints((prev) => prev.filter((p) => p.id !== id));
    setSelectedIds((prev) => prev.filter((item) => item !== id));
    if (activePointId === id) {
      const remaining = points.find((p) => p.id !== id);
      if (remaining) setActivePointId(remaining.id);
    }
  };

  const applyPreset = (presetId: string) => {
    const preset = ROUTE_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setRouteName(preset.routeName);
    setThemeDesc(preset.themeDesc);
    setSelectedIds(preset.selectedIds);
    if (preset.selectedIds[0]) setActivePointId(preset.selectedIds[0]);
    onNotify(`Đã nạp tuyến mẫu "${preset.routeName}"`);
  };

  const handlePublish = async (e: FormEvent) => {
    e.preventDefault();
    if (!authorName.trim() || !className.trim() || !routeName.trim()) {
      onNotify('Vui lòng nhập họ tên, lớp và tên tuyến hành trình Mạch Huế Map.');
      return;
    }
    if (selectedIds.length < 2) {
      onNotify('Hãy chọn nối ít nhất 2 điểm di sản để tạo tuyến khám phá.');
      return;
    }

    const baseBook =
      HERITAGE_ITEMS.find((b) => b.id === 'hueconlaivoidisan') ?? HERITAGE_ITEMS[0];
    const pointNames = orderedRoutePoints.map((p) => p.name).join(' → ');

    setSubmitting(true);
    try {
      const resp = await fetch('/api/creations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'map',
          title: routeName.trim(),
          authorName: authorName.trim(),
          className: className.trim(),
          bookId: baseBook.id,
          bookTitle: baseBook.bookTitle,
          summary: `${themeDesc.trim()} (${orderedRoutePoints.length} điểm nối: ${pointNames})`.slice(
            0,
            210
          ),
          durationLabel: `${orderedRoutePoints.length} điểm nối`,
          mapRoute: {
            routeName: routeName.trim(),
            themeDesc: themeDesc.trim(),
            selectedIds,
            points,
          },
        }),
      });
      if (!resp.ok) {
        onNotify('Không thể lưu Mạch Huế Map lên Kho Tri Thức.');
        return;
      }
      onPublishSuccess();
      onNotify('Đã xuất bản Mạch Huế Map của bạn lên Kho Tri Thức!');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handlePublish}
      className="mt-8 rounded-3xl border border-[#172d35]/15 bg-[#fbf9f5] p-5 shadow-xs sm:p-6"
    >
      {/* Header & Theme Route Presets */}
      <div className="flex flex-col justify-between gap-4 border-b border-[#172d35]/12 pb-4 lg:flex-row lg:items-end">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#6B2D5C]">
            01. MẠCH HUẾ MAP | BẢN ĐỒ DI SẢN – MẠCH NỐI GIÁ TRỊ
          </div>
          <h3 className="mt-1 font-serif text-2xl font-semibold text-[#142b36]">
            Gom những dấu ấn di sản – Mở ra những hành trình khám phá.
          </h3>
          <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[#4f5d59]">
            Chọn các dấu ấn từ 26 chuyên đề <em>Huế còn lại với di sản</em>, phân nhóm Di sản vật thể – phi vật thể – tư liệu, gắn thẻ thông tin có trích dẫn &amp; mã QR rồi nối thành tuyến hành trình theo chủ đề.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-semibold text-[#5c7068]">Tuyến gợi ý:</span>
          {ROUTE_PRESETS.map((preset, idx) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset.id)}
              className="rounded-full border border-[#6B2D5C]/25 bg-[#F8EFF6] px-3 py-1.5 text-[11px] font-semibold text-[#6B2D5C] hover:bg-[#efe0ec] whitespace-nowrap"
            >
              Mạch 0{idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Group Filter + Add Point Toolbar */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1 rounded-full bg-[#f1ede4] p-1">
          {[
            { id: 'all' as const, label: `Tất cả dấu ấn (${points.length})` },
            { id: 'vat-the' as const, label: 'Di sản vật thể' },
            { id: 'phi-vat-the' as const, label: 'Di sản phi vật thể' },
            { id: 'tu-lieu' as const, label: 'Di sản tư liệu' },
          ].map((g) => {
            const active = groupFilter === g.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setGroupFilter(g.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#142b36] text-white'
                    : 'text-[#4a5a56] hover:text-[#142b36]'
                }`}
              >
                {g.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleAddCustomPoint}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#6B2D5C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#532047] whitespace-nowrap"
        >
          <Plus className="h-3.5 w-3.5" />
          Thêm dấu ấn di sản mới
        </button>
      </div>

      {/* Main Split Workspace: Map + Heritage Sequence (Left) & Heritage Info Card Editor + Publish (Right) */}
      <div className="mt-5 grid items-start gap-6 lg:grid-cols-[1.18fr_0.82fr]">
        {/* Left: Real Leaflet Map + Ordered Route Connector Bar + Selectable Points */}
        <div className="space-y-4">
          <MachHueLeafletView
            points={visiblePoints}
            selectedIds={selectedIds}
            activePointId={activePoint?.id ?? ''}
            onSelectPoint={setActivePointId}
          />

          {/* Connected Heritage Route Trail */}
          <div className="rounded-2xl border border-[#172d35]/12 bg-white p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#6B2D5C]">
                <Route className="h-4 w-4" />
                Mạch nối hành trình ({orderedRoutePoints.length} điểm)
              </div>
              <span className="text-[11px] text-[#5c7068]">
                Bấm vào điểm bên dưới để chỉnh thẻ hoặc đổi thứ tự tuyến
              </span>
            </div>

            {orderedRoutePoints.length === 0 ? (
              <p className="mt-2.5 text-xs text-[#5c7068]">
                Chưa có điểm nào trong tuyến. Hãy bật nút “Nối vào tuyến” trên các dấu ấn di sản bên dưới.
              </p>
            ) : (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {orderedRoutePoints.map((pt, idx) => {
                  const meta = GROUP_META[pt.group];
                  const isActive = pt.id === activePoint?.id;
                  return (
                    <div
                      key={pt.id}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-colors ${
                        isActive ? 'ring-2 ring-[#F9A43E]/60' : ''
                      }`}
                      style={{
                        backgroundColor: meta.bg,
                        borderColor: meta.border,
                        color: meta.color,
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setActivePointId(pt.id)}
                        className="inline-flex items-center gap-1.5 font-semibold"
                      >
                        <span
                          className="grid h-4 w-4 place-items-center rounded-full text-[10px] font-bold text-white"
                          style={{ backgroundColor: meta.color }}
                        >
                          {idx + 1}
                        </span>
                        <span className="max-w-[175px] truncate">{pt.name}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => movePointInRoute(pt.id, -1)}
                        disabled={idx === 0}
                        aria-label="Đưa điểm lên trước"
                        className="p-0.5 opacity-70 hover:opacity-100 disabled:opacity-25"
                      >
                        <ArrowUp className="h-3 w-3" />
                      </button>
                      <button
                        type="button"
                        onClick={() => movePointInRoute(pt.id, 1)}
                        disabled={idx === orderedRoutePoints.length - 1}
                        aria-label="Đưa điểm xuống sau"
                        className="p-0.5 opacity-70 hover:opacity-100 disabled:opacity-25"
                      >
                        <ArrowDown className="h-3 w-3" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Grid of Heritage Points to Inspect or Toggle in Route */}
          <div className="grid gap-2.5 sm:grid-cols-2">
            {visiblePoints.map((pt) => {
              const meta = GROUP_META[pt.group];
              const inRoute = selectedIds.includes(pt.id);
              const isActive = pt.id === activePoint?.id;
              return (
                <div
                  key={pt.id}
                  onClick={() => setActivePointId(pt.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActivePointId(pt.id);
                    }
                  }}
                  className={`flex cursor-pointer flex-col justify-between rounded-2xl border p-3.5 transition-all ${
                    isActive
                      ? 'border-[#142b36] bg-white shadow-sm ring-2 ring-[#F9A43E]/40'
                      : 'border-[#172d35]/12 bg-white/80 hover:bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span
                        className="text-[10px] font-bold uppercase tracking-wider"
                        style={{ color: meta.color }}
                      >
                        {meta.label}
                      </span>
                      <div className="shrink-0">
                        <MindmapStickerGlyph stickerId={pt.stickerId} className="h-6 w-6" />
                      </div>
                    </div>
                    <h4 className="mt-1 font-serif text-sm font-semibold text-[#142b36]">
                      {pt.name}
                    </h4>
                    <p className="mt-0.5 text-[11px] text-[#5c7068]">{pt.ward}</p>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#172d35]/8 pt-2">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        togglePointInRoute(pt.id);
                      }}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap ${
                        inRoute
                          ? 'bg-[#142b36] text-white'
                          : 'border border-[#172d35]/20 bg-[#faf8f4] text-[#142b36] hover:bg-[#efeae0]'
                      }`}
                    >
                      {inRoute
                        ? `Trong tuyến (#${selectedIds.indexOf(pt.id) + 1})`
                        : '+ Nối vào tuyến'}
                    </button>
                    {pt.id.startsWith('mh-custom-') && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDeleteCustomPoint(pt.id);
                        }}
                        aria-label="Xóa điểm di sản tự thêm"
                        className="rounded-full p-1 text-[#BC2C29] hover:bg-[#FDF2F0]"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Active Heritage Card Inspector + QR + Route Publish Form */}
        <div className="space-y-4">
          {activePoint && (
            <div className="rounded-2xl border border-[#172d35]/15 bg-white p-4 shadow-xs space-y-3">
              <div className="flex items-center justify-between gap-2 border-b border-[#172d35]/10 pb-2.5">
                <div className="flex items-center gap-2">
                  <MindmapStickerGlyph stickerId={activePoint.stickerId} className="h-7 w-7" />
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#6B2D5C]">
                      Thẻ thông tin điểm di sản
                    </div>
                    <div className="text-xs font-semibold text-[#142b36]">
                      {GROUP_META[activePoint.group].label}
                    </div>
                  </div>
                </div>
                <div className="rounded-lg border border-[#172d35]/12 bg-[#faf8f4] p-1">
                  <QRCodeSVG
                    value={activePoint.qrUrl}
                    size={54}
                    fgColor="#142b36"
                    bgColor="#faf8f4"
                  />
                </div>
              </div>

              <div className="grid gap-2.5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-semibold text-[#142b36]">
                    Tên di sản
                  </label>
                  <input
                    type="text"
                    value={activePoint.name}
                    onChange={(e) => updateActivePoint({ name: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#172d35]/20 bg-[#faf8f4] px-3 py-1.5 text-xs font-semibold text-[#142b36]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#142b36]">
                    Nhóm di sản
                  </label>
                  <select
                    value={activePoint.group}
                    onChange={(e) =>
                      updateActivePoint({ group: e.target.value as HeritageGroupType })
                    }
                    className="mt-1 w-full rounded-xl border border-[#172d35]/20 bg-[#faf8f4] px-2.5 py-1.5 text-xs text-[#142b36]"
                  >
                    <option value="vat-the">Di sản vật thể</option>
                    <option value="phi-vat-the">Di sản phi vật thể</option>
                    <option value="tu-lieu">Di sản tư liệu</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#142b36]">
                    Sticker minh họa
                  </label>
                  <select
                    value={activePoint.stickerId}
                    onChange={(e) => updateActivePoint({ stickerId: e.target.value })}
                    className="mt-1 w-full rounded-xl border border-[#172d35]/20 bg-[#faf8f4] px-2.5 py-1.5 text-xs text-[#142b36]"
                  >
                    {MINDMAP_STICKERS.map((st) => (
                      <option key={st.id} value={st.id}>
                        {st.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="flex items-center gap-1 text-[11px] font-semibold text-[#142b36]">
                  <BookMarked className="h-3 w-3 text-[#8d5228]" />
                  Nội dung khảo cứu
                </label>
                <textarea
                  rows={2}
                  value={activePoint.researchContent}
                  onChange={(e) => updateActivePoint({ researchContent: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#172d35]/20 bg-[#faf8f4] p-2 text-xs leading-relaxed text-[#142b36]"
                />
              </div>

              <div>
                <label className="flex items-center gap-1 text-[11px] font-semibold text-[#142b36]">
                  <Sparkles className="h-3 w-3 text-[#6B2D5C]" />
                  Giá trị nổi bật
                </label>
                <textarea
                  rows={2}
                  value={activePoint.highlightValue}
                  onChange={(e) => updateActivePoint({ highlightValue: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#172d35]/20 bg-[#faf8f4] p-2 text-xs leading-relaxed text-[#142b36]"
                />
              </div>

              <div>
                <label className="flex items-center gap-1 text-[11px] font-semibold text-[#142b36]">
                  <Compass className="h-3 w-3 text-[#143B4D]" />
                  Góc nhìn của người đọc
                </label>
                <textarea
                  rows={2}
                  value={activePoint.readerPerspective}
                  onChange={(e) => updateActivePoint({ readerPerspective: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#172d35]/20 bg-[#faf8f4] p-2 text-xs leading-relaxed text-[#142b36]"
                />
              </div>

              <div>
                <label className="flex items-center gap-1 text-[11px] font-semibold text-[#142b36]">
                  <Quote className="h-3 w-3 text-[#8C1D14]" />
                  Trích dẫn có ghi nguồn
                </label>
                <input
                  type="text"
                  value={activePoint.citation}
                  onChange={(e) => updateActivePoint({ citation: e.target.value })}
                  className="mt-1 w-full rounded-xl border border-[#172d35]/20 bg-[#faf8f4] px-3 py-1.5 text-[11px] italic text-[#384845]"
                />
              </div>

              <div className="flex items-center justify-between gap-2 rounded-xl bg-[#f4efe4] px-3 py-2 text-[11px] text-[#4f5d59]">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-[#8C1D14]" />
                  {activePoint.ward}
                </span>
                <span className="font-mono text-[10px]">QR tư liệu mở rộng</span>
              </div>
            </div>
          )}

          {/* Publish Mạch Huế Map Form */}
          <div className="rounded-2xl border border-[#172d35]/15 bg-white p-4 shadow-xs space-y-2.5">
            <div className="text-xs font-bold uppercase tracking-wider text-[#142b36]">
              Đặt tên tuyến &amp; Xuất bản Mạch Huế Map
            </div>
            <input
              type="text"
              value={routeName}
              onChange={(e) => setRouteName(e.target.value)}
              placeholder="Tên tuyến khám phá (VD: Mạch di sản sông Hương)"
              className="w-full rounded-xl border border-[#172d35]/20 bg-[#faf8f4] px-3 py-2 text-xs font-semibold text-[#142b36]"
            />
            <textarea
              rows={2}
              value={themeDesc}
              onChange={(e) => setThemeDesc(e.target.value)}
              placeholder="Thông điệp chủ đề nối kết các điểm di sản..."
              className="w-full rounded-xl border border-[#172d35]/20 bg-[#faf8f4] p-2 text-xs text-[#142b36]"
            />
            <div className="grid gap-2 sm:grid-cols-2">
              <input
                type="text"
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Họ và tên học sinh"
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

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-[#142b36] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#234554] disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5" />
              {submitting ? 'Đang lưu Mạch Huế Map...' : 'Xuất bản Mạch Huế Map lên Kho Tri Thức'}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
