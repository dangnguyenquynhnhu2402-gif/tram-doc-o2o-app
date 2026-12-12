import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import {
  MapPin,
  Navigation,
  BookOpen,
  Copy,
  Check,
  MessageSquareQuote,
  Ticket,
  Box,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { HERITAGE_ITEMS, type HeritageItem } from '../data/heritageData';
import { FIGMA_GENTLE, FIGMA_QUICK, FIGMA_VIEWPORT } from '../utils/figmaMotion';

interface HeritageMapSectionProps {
  selectedPlaceId: string;
  onSelectPlace: (id: string) => void;
  onOpenBook: (item: HeritageItem, tab?: 'read' | '3d' | 'borrow') => void;
  onOpenCritical: (item: HeritageItem) => void;
  onTrackMapEvent: () => void;
  onNotify: (msg: string) => void;
}

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function safeMoveMap(
  map: L.Map,
  coords: [number, number],
  zoom: number,
  duration = 0.7
) {
  const [lat, lng] = coords;
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return;

  try {
    map.stop();
    map.invalidateSize({ animate: false });
    const size = map.getSize();
    const center = map.getCenter();
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const hasValidSize = Number.isFinite(size.x) && Number.isFinite(size.y) && size.x > 20 && size.y > 20;
    const hasValidCenter =
      center && Number.isFinite(center.lat) && Number.isFinite(center.lng);

    if (!hasValidSize || !hasValidCenter || prefersReducedMotion) {
      map.setView([lat, lng], zoom, { animate: false });
      return;
    }

    const dLat = Math.abs(center.lat - lat);
    const dLng = Math.abs(center.lng - lng);
    if (dLat < 1e-6 && dLng < 1e-6 && map.getZoom() === zoom) {
      return;
    }

    map.flyTo([lat, lng], zoom, { duration });
  } catch {
    try {
      map.setView([lat, lng], zoom, { animate: false });
    } catch {
      // Ignore if map was unmounted mid-frame
    }
  }
}

export function HeritageMapSection({
  selectedPlaceId,
  onSelectPlace,
  onOpenBook,
  onOpenCritical,
  onTrackMapEvent,
  onNotify,
}: HeritageMapSectionProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});
  const userMarkerRef = useRef<L.CircleMarker | null>(null);
  const hasMountedSelectionRef = useRef(false);

  const [userCoords, setUserCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [gpsMessage, setGpsMessage] = useState(
    'Chưa bật GPS — Bấm "Định vị GPS của tôi" để tính khoảng cách tới từng di sản.'
  );
  const [copiedCode, setCopiedCode] = useState(false);

  const selectedItem =
    HERITAGE_ITEMS.find((p) => p.id === selectedPlaceId) ?? HERITAGE_ITEMS[0];

  // Initialize Leaflet Map once
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapInstanceRef.current) return;

    const initialCoords: [number, number] =
      HERITAGE_ITEMS[0]?.coords ?? [16.4665, 107.5835];

    const map = L.map(container, {
      scrollWheelZoom: false,
    }).setView(initialCoords, 13);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; OpenStreetMap · Thư viện mở NTT',
    }).addTo(map);

    HERITAGE_ITEMS.forEach((place, idx) => {
      if (!Number.isFinite(place.coords[0]) || !Number.isFinite(place.coords[1])) {
        return;
      }

      const icon = L.divIcon({
        className: '',
        html: `<div class="ntt-map-pin ${place.id === selectedPlaceId ? 'is-selected' : ''}">${idx + 1}</div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 17],
      });

      const marker = L.marker(place.coords, { icon }).addTo(map);
      marker.bindPopup(
        `<div style="font-family:'Plus Jakarta Sans',sans-serif;min-width:210px">
          <div style="font-weight:700;font-size:13px;color:#142b36">${place.name}</div>
          <div style="font-size:11px;color:#5c7068;margin-top:2px">${place.adminAfterMerge}</div>
          <div style="font-size:11px;color:#9c5947;margin-top:5px;font-weight:600">${place.bookTitle} (${place.libCode})</div>
        </div>`
      );
      marker.on('click', () => {
        onSelectPlace(place.id);
        onTrackMapEvent();
      });
      markersRef.current[place.id] = marker;
    });

    mapInstanceRef.current = map;

    const rafId = window.requestAnimationFrame(() => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.invalidateSize({ animate: false });
      }
    });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        if (mapInstanceRef.current) {
          mapInstanceRef.current.invalidateSize({ animate: false });
        }
      });
      resizeObserver.observe(container);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      if (resizeObserver) resizeObserver.disconnect();
      map.stop();
      map.remove();
      mapInstanceRef.current = null;
      markersRef.current = {};
      userMarkerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync active marker icon & move map safely when selectedPlaceId changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    Object.entries(markersRef.current).forEach(([id, marker]) => {
      const idx = HERITAGE_ITEMS.findIndex((p) => p.id === id);
      if (idx < 0) return;
      const isSel = id === selectedPlaceId;
      marker.setIcon(
        L.divIcon({
          className: '',
          html: `<div class="ntt-map-pin ${isSel ? 'is-selected' : ''}">${idx + 1}</div>`,
          iconSize: [34, 34],
          iconAnchor: [17, 17],
        })
      );
      if (isSel && map && hasMountedSelectionRef.current) {
        safeMoveMap(map, HERITAGE_ITEMS[idx].coords, 14, 0.7);
      }
    });
    hasMountedSelectionRef.current = true;
  }, [selectedPlaceId]);

  const handleLocateGps = () => {
    if (!navigator.geolocation) {
      setGpsMessage('Trình duyệt không hỗ trợ định vị GPS.');
      return;
    }
    setGpsMessage('Đang xác định tọa độ GPS hiện tại...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
          setGpsMessage('Tọa độ GPS chưa hợp lệ. Vui lòng thử lại.');
          return;
        }
        const coords = { lat, lng };
        setUserCoords(coords);
        setGpsMessage(
          `Đã định vị GPS: ${coords.lat.toFixed(4)}° N, ${coords.lng.toFixed(4)}° E`
        );
        const map = mapInstanceRef.current;
        if (map) {
          if (userMarkerRef.current) userMarkerRef.current.remove();
          userMarkerRef.current = L.circleMarker([coords.lat, coords.lng], {
            radius: 9,
            fillColor: '#1e6f50',
            color: '#ffffff',
            weight: 2.5,
            opacity: 1,
            fillOpacity: 0.9,
          })
            .addTo(map)
            .bindPopup('<strong>Vị trí GPS hiện tại của bạn</strong>')
            .openPopup();
          safeMoveMap(map, [coords.lat, coords.lng], 14, 0.8);
        }
        onTrackMapEvent();
        onNotify('Đã cập nhật vị trí GPS và khoảng cách tới các di sản Huế.');
      },
      () => {
        setGpsMessage('Chưa lấy được tọa độ GPS (vui lòng cấp quyền vị trí trên trình duyệt).');
        onNotify('Không thể truy cập GPS. Bạn vẫn có thể chọn từng địa danh trực tiếp trên bản đồ.');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const handleNearestPlace = () => {
    if (!userCoords) {
      onNotify('Hãy bấm "Định vị GPS của tôi" trước để tìm địa danh gần nhất.');
      handleLocateGps();
      return;
    }
    let nearest = HERITAGE_ITEMS[0];
    let minKm = Infinity;
    HERITAGE_ITEMS.forEach((p) => {
      const d = haversineKm(userCoords.lat, userCoords.lng, p.coords[0], p.coords[1]);
      if (d < minKm) {
        minKm = d;
        nearest = p;
      }
    });
    onSelectPlace(nearest.id);
    onNotify(`Gần bạn nhất là ${nearest.name} (~${minKm.toFixed(2)} km).`);
  };

  const handleCopyCode = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(selectedItem.libCode);
    }
    setCopiedCode(true);
    onNotify(`Đã sao chép mã kho thư viện: ${selectedItem.libCode}`);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  const distanceKm = userCoords
    ? haversineKm(
        userCoords.lat,
        userCoords.lng,
        selectedItem.coords[0],
        selectedItem.coords[1]
      )
    : null;

  return (
    <section
      id="ban-do-gps"
      className="border-y border-[#BA833E]/30 bg-[#F4EBD2]/75 py-16 lg:py-20"
    >
      <div className="mx-auto max-w-[1200px] px-5 lg:px-7">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={FIGMA_VIEWPORT}
          transition={FIGMA_GENTLE}
          className="border-b border-[#BA833E]/30 pb-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#FFFAE6] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#8D2315] border border-[#BA833E]/40">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C75816]" />
            Thư viện mở NTT · Thành phố Huế
          </span>
          <h2 className="mt-2.5 font-serif text-3xl font-semibold tracking-tight text-[#1E4352] sm:text-4xl text-balance">
            Bản đồ Địa chí GPS Huế
          </h2>
        </motion.div>

        {/* GPS & Quick Controls Toolbar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={FIGMA_QUICK}
              onClick={handleLocateGps}
              className="inline-flex items-center gap-2 rounded-full bg-[#F9A43E] px-4 py-2.5 text-xs font-bold text-[#611408] shadow-xs hover:bg-[#f2982a] whitespace-nowrap"
            >
              <Navigation className="h-3.5 w-3.5" />
              Định vị GPS của tôi
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={FIGMA_QUICK}
              onClick={handleNearestPlace}
              className="inline-flex items-center gap-2 rounded-full bg-[#1E4352] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#2a586b] whitespace-nowrap"
            >
              <MapPin className="h-3.5 w-3.5" />
              Địa danh gần nhất
            </motion.button>
          </div>

          <div className="rounded-full border border-[#BA833E]/35 bg-[#FFFCF2] px-4 py-2 text-xs text-[#594432] tabular-nums">
            {gpsMessage}
          </div>
        </div>

        {/* Segmented Landmark Selector Bar with Figma Smart Animate Morphing Pill */}
        <div className="mt-4 flex flex-wrap gap-1.5" role="tablist" aria-label="Danh sách địa danh Huế">
          {HERITAGE_ITEMS.map((place, idx) => {
            const active = place.id === selectedItem.id;
            const d = userCoords
              ? haversineKm(userCoords.lat, userCoords.lng, place.coords[0], place.coords[1])
              : null;
            return (
              <motion.button
                key={place.id}
                type="button"
                role="tab"
                aria-selected={active}
                whileTap={{ scale: 0.96 }}
                onClick={() => {
                  onSelectPlace(place.id);
                  onTrackMapEvent();
                }}
                className={`relative rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'border-[#142b36] text-white'
                    : 'border-[#172d35]/15 bg-white text-[#172d35] hover:border-[#b78c50]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="map-landmark-pill"
                    transition={FIGMA_QUICK}
                    className="absolute inset-0 rounded-full bg-[#142b36]"
                  />
                )}
                <span className="relative z-10">
                  <span className="font-mono opacity-75">0{idx + 1}.</span> {place.shortName}
                  {d !== null && (
                    <span className="ml-1 font-mono text-[11px] opacity-80 tabular-nums">
                      ({d.toFixed(1)} km)
                    </span>
                  )}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* 2-Column Balanced Split: Map + Animated Book Dossier */}
        <div className="mt-5 grid items-stretch gap-5 lg:grid-cols-[1.12fr_0.88fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={FIGMA_VIEWPORT}
            transition={FIGMA_GENTLE}
            className="min-h-[460px] overflow-hidden rounded-3xl border border-[#172d35]/15 bg-[#dce3de]"
          >
            <div
              ref={mapContainerRef}
              className="h-full min-h-[460px] w-full z-10"
              aria-label="Bản đồ số di sản Huế"
            />
          </motion.div>

          <aside className="flex flex-col justify-between rounded-3xl border border-[#172d35]/15 bg-white p-6 shadow-xs overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedItem.id}
                initial={{ opacity: 0, x: 14 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={FIGMA_QUICK}
              >
              <div className="flex items-center gap-2 text-xs text-[#9c5947]">
                <span className="font-semibold uppercase tracking-wider">
                  Hồ sơ Địa danh &amp; Sách gốc
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono font-semibold">{selectedItem.libCode}</span>
              </div>

              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#142b36]">
                {selectedItem.name}
              </h3>

              <p className="mt-1.5 border-b border-[#172d35]/12 pb-3 text-xs leading-relaxed text-[#5c7068] tabular-nums">
                Đơn vị hành chính mới: <strong className="text-[#172d35]">{selectedItem.adminAfterMerge}</strong>
                <br />
                Tọa độ GPS: {selectedItem.coords[0].toFixed(4)}° N,{' '}
                {selectedItem.coords[1].toFixed(4)}° E
                {distanceKm !== null && ` · Cách bạn ~${distanceKm.toFixed(2)} km`}
              </p>

              {/* Library Book Locator Card */}
              <div className="mt-4 rounded-2xl border border-[#b78c50]/40 bg-[#f7f4ee] p-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9c5947]">
                  Cuốn sách tại Thư viện THPT Nguyễn Trường Tộ
                </div>
                <h4 className="mt-1 font-serif text-lg font-semibold text-[#142b36]">
                  {selectedItem.bookTitle}
                </h4>
                <div className="mt-1 text-xs text-[#4f5d59]">
                  {selectedItem.author} · {selectedItem.publisher}
                </div>
                <div className="mt-2 text-xs text-[#142b36]">
                  Vị trí kệ: <strong>{selectedItem.shelfLocation}</strong> · Còn{' '}
                  <strong className="tabular-nums">{selectedItem.availableCopies}</strong>/
                  <span className="tabular-nums">{selectedItem.totalCopies}</span> bản giấy
                </div>

                <div className="mt-3 flex items-center justify-between gap-2 rounded-xl bg-[#142b36] px-3 py-2 text-xs text-[#f6f0e4]">
                  <span>
                    Mã nguồn:{' '}
                    <code className="font-mono font-semibold text-[#d5b77f]">
                      {selectedItem.libCode}
                    </code>
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyCode}
                    className="inline-flex items-center gap-1 rounded-full border border-[#d5b77f]/50 px-2.5 py-1 text-[11px] text-[#d5b77f] hover:bg-[#b78c50] hover:text-[#142b36]"
                  >
                    {copiedCode ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                    {copiedCode ? 'Đã chép' : 'Sao chép'}
                  </button>
                </div>
              </div>

              <div className="mt-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9c5947]">
                  Điểm nổi bật của tài liệu
                </div>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[#384845]">
                  {selectedItem.highlights.map((hl) => (
                    <li key={hl} className="flex gap-2">
                      <span className="text-[#b78c50]" aria-hidden="true">
                        •
                      </span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-5 grid grid-cols-2 gap-2 border-t border-[#172d35]/12 pt-4">
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                transition={FIGMA_QUICK}
                onClick={() => onOpenBook(selectedItem, 'read')}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#142b36] px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-[#234554] whitespace-nowrap"
              >
                <BookOpen className="h-3.5 w-3.5" />
                Đọc thử
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                transition={FIGMA_QUICK}
                onClick={() => onOpenBook(selectedItem, '3d')}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#8d5228] px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-[#73411e] whitespace-nowrap"
              >
                <Box className="h-3.5 w-3.5" />
                Bản 3D
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                transition={FIGMA_QUICK}
                onClick={() => onOpenBook(selectedItem, 'borrow')}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#700000] px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-[#520000] whitespace-nowrap"
              >
                <Ticket className="h-3.5 w-3.5" />
                Mượn sách
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.96 }}
                transition={FIGMA_QUICK}
                onClick={() => onOpenCritical(selectedItem)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#172d35]/20 px-3.5 py-2.5 text-xs font-semibold text-[#172d35] hover:bg-[#f1ede4] whitespace-nowrap"
              >
                <MessageSquareQuote className="h-3.5 w-3.5" />
                Phản biện
              </motion.button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
