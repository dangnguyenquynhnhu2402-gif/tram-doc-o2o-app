import { useRef, useState, type FormEvent } from 'react';
import {
  Mic,
  Square,
  Play,
  Pause,
  GitBranch,
  Volume2,
  Plus,
  X,
  Pencil,
  Map as MapIcon,
  Route,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { QRCodeSVG } from 'qrcode.react';
import { HERITAGE_ITEMS, RUBRIC_CRITERIA } from '../data/heritageData';
import { FIGMA_GENTLE, FIGMA_QUICK, FIGMA_VIEWPORT } from '../utils/figmaMotion';
import {
  MindmapCanvasView,
  MindmapStudio,
  normalizeLegacyMindmap,
  type CanvasStickerData,
  type MindmapDocument,
  type MindmapNodeData,
} from './MindmapStudio';
import {
  MachHueLeafletView,
  MachHueMapStudio,
  type MachHueMapDocument,
} from './MachHueMapStudio';

export interface CreationRecord {
  id: string;
  type: 'mindmap' | 'podcast' | 'map';
  title: string;
  authorName: string;
  className: string;
  bookId: string;
  bookTitle: string;
  summary: string;
  durationLabel?: string;
  audioDataUrl?: string;
  podcastScript?: string;
  mindmapNodes?: MindmapNodeData[];
  centerColorId?: string;
  centerStickerId?: string;
  centerX?: number;
  centerY?: number;
  canvasBg?: string;
  canvasStickers?: CanvasStickerData[];
  mapRoute?: MachHueMapDocument;
  rubricScores: {
    logic: number;
    multiPerspective: number;
    solution: number;
  };
  createdAt: string;
}

interface TramHanhStudioProps {
  creations: CreationRecord[];
  onCreationPublished: () => void;
  onNotify: (msg: string) => void;
}

export function TramHanhStudio({
  creations,
  onCreationPublished,
  onNotify,
}: TramHanhStudioProps) {
  const [activeTab, setActiveTab] = useState<
    'showcase' | 'create-map' | 'create-mindmap' | 'create-podcast'
  >('showcase');
  const [filterType, setFilterType] = useState<'all' | 'map' | 'mindmap' | 'podcast'>('all');
  const [selectedMindmap, setSelectedMindmap] = useState<CreationRecord | null>(null);
  const [selectedMapRecord, setSelectedMapRecord] = useState<CreationRecord | null>(null);
  const [previewMapActiveId, setPreviewMapActiveId] = useState<string>('');
  const [remixDoc, setRemixDoc] = useState<MindmapDocument | null>(null);
  const [remixMapDoc, setRemixMapDoc] = useState<MachHueMapDocument | null>(null);
  const [studioKey, setStudioKey] = useState(0);
  const [mapStudioKey, setMapStudioKey] = useState(0);
  const [playingPodcastId, setPlayingPodcastId] = useState<string | null>(null);
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);

  // Podcast studio state
  const [podAuthor, setPodAuthor] = useState('');
  const [podClass, setPodClass] = useState('');
  const [podBookId, setPodBookId] = useState(HERITAGE_ITEMS[0]?.id ?? '');
  const [podTitle, setPodTitle] = useState('');
  const [podScript, setPodScript] = useState('');
  const [recording, setRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string>('');
  const [podSubmitting, setPodSubmitting] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const timerRef = useRef<number | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  const filteredCreations = creations.filter(
    (c) => filterType === 'all' || c.type === filterType
  );

  const togglePlayPodcast = (item: CreationRecord) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    if (playingPodcastId === item.id) {
      if (audioPlayerRef.current) audioPlayerRef.current.pause();
      setPlayingPodcastId(null);
      return;
    }

    if (item.audioDataUrl) {
      if (!audioPlayerRef.current) {
        audioPlayerRef.current = new Audio();
      }
      audioPlayerRef.current.src = item.audioDataUrl;
      audioPlayerRef.current.onended = () => setPlayingPodcastId(null);
      audioPlayerRef.current.play().catch(() => {
        setPlayingPodcastId(null);
      });
      setPlayingPodcastId(item.id);
      return;
    }

    if (item.podcastScript && 'speechSynthesis' in window) {
      const utter = new SpeechSynthesisUtterance(item.podcastScript);
      utter.lang = 'vi-VN';
      utter.rate = 1.0;
      utter.onend = () => setPlayingPodcastId(null);
      utter.onerror = () => setPlayingPodcastId(null);
      window.speechSynthesis.speak(utter);
      setPlayingPodcastId(item.id);
    } else {
      onNotify('Đã mở kịch bản tập Podcast "Chuyện Cố đô".');
    }
  };

  const handleRemixMindmap = (record: CreationRecord) => {
    const doc = normalizeLegacyMindmap(
      record.title,
      record.bookId,
      record.mindmapNodes ?? [],
      {
        centerColorId: record.centerColorId,
        centerStickerId: record.centerStickerId,
        centerX: record.centerX,
        centerY: record.centerY,
        canvasBg: record.canvasBg,
        canvasStickers: record.canvasStickers,
      }
    );
    setRemixDoc(doc);
    setStudioKey((k) => k + 1);
    setSelectedMindmap(null);
    setActiveTab('create-mindmap');
    onNotify('Đã mở sơ đồ vào xưởng để bạn tùy ý chỉnh sửa màu sắc & sticker!');
  };

  const handleRemixMap = (record: CreationRecord) => {
    if (!record.mapRoute) return;
    setRemixMapDoc(record.mapRoute);
    setMapStudioKey((k) => k + 1);
    setSelectedMapRecord(null);
    setActiveTab('create-map');
    onNotify('Đã mở Mạch Huế Map để bạn bổ sung dấu ấn & nối tuyến khám phá mới!');
  };

  const startRecording = async () => {
    if (!navigator.mediaDevices?.getUserMedia) {
      onNotify('Trình duyệt không hỗ trợ ghi âm trực tiếp; bạn vẫn có thể soạn kịch bản Podcast.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.onloadend = () => {
          if (typeof reader.result === 'string') {
            setRecordedAudioUrl(reader.result);
          }
        };
        reader.readAsDataURL(blob);
        stream.getTracks().forEach((t) => t.stop());
      };
      recorder.start();
      mediaRecorderRef.current = recorder;
      setRecording(true);
      setRecordSeconds(0);
      timerRef.current = window.setInterval(() => {
        setRecordSeconds((s) => s + 1);
      }, 1000);
    } catch {
      onNotify('Chưa được cấp quyền Micro. Bạn có thể soạn kịch bản Podcast để đăng tải.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop();
      setRecording(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
  };

  const handlePublishPodcast = async (e: FormEvent) => {
    e.preventDefault();
    if (!podAuthor.trim() || !podClass.trim() || !podTitle.trim() || !podScript.trim()) {
      onNotify('Vui lòng nhập đầy đủ thông tin tập Podcast "Chuyện Cố đô" và nội dung.');
      return;
    }
    const book = HERITAGE_ITEMS.find((b) => b.id === podBookId) ?? HERITAGE_ITEMS[0];
    const mins = Math.floor(recordSeconds / 60);
    const secs = recordSeconds % 60;
    const durationLabel =
      recordSeconds > 0
        ? `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
        : '03:30';

    setPodSubmitting(true);
    try {
      const resp = await fetch('/api/creations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'podcast',
          title: podTitle.trim(),
          authorName: podAuthor.trim(),
          className: podClass.trim(),
          bookId: book.id,
          bookTitle: book.bookTitle,
          summary: podScript.trim().slice(0, 175),
          durationLabel,
          audioDataUrl: recordedAudioUrl || undefined,
          podcastScript: podScript.trim(),
        }),
      });
      if (!resp.ok) {
        onNotify('Không thể đăng tập Podcast.');
        return;
      }
      setPodTitle('');
      setPodScript('');
      setRecordedAudioUrl('');
      setRecordSeconds(0);
      setActiveTab('showcase');
      onCreationPublished();
      onNotify('Đã phát hành tập Podcast "Chuyện Cố đô" lên website!');
    } finally {
      setPodSubmitting(false);
    }
  };

  return (
    <section id="tram-hanh" className="mx-auto max-w-[1200px] border-t border-[#8B5E34]/15 px-5 py-12 lg:px-7 lg:py-16">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={FIGMA_VIEWPORT}
        transition={FIGMA_GENTLE}
        className="flex flex-col justify-between gap-4 border-b border-[#532548]/15 pb-6 md:flex-row md:items-end"
      >
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#532548]">
            Trạm 3 – Trạm Hành | Từ trang sách đến sáng tạo
          </div>
          <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#142b36] sm:text-4xl text-balance">
            Biến hiểu biết thành sản phẩm – Biến sản phẩm thành sự lan tỏa.
          </h2>
          <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#4f5d59]">
            Mỗi trang sách là một điểm khởi đầu. Mỗi góc nhìn là một cách kể. Mỗi sản phẩm là một dấu ấn của người đọc: từ{' '}
            <strong className="text-[#142b36]">01. Mạch Huế Map (Bản đồ Dấu ấn Huế xưa)</strong>, Sơ đồ tư duy đa sắc đến Podcast Chuyện Cố đô.
          </p>
        </div>

        {/* Workspace Mode Switcher */}
        <div
          className="no-scrollbar flex max-w-full gap-1 overflow-x-auto rounded-full bg-[#f1ede4] p-1 shrink-0"
          role="tablist"
        >
          {[
            { id: 'showcase' as const, label: `Kho Tri Thức (${creations.length})`, icon: null },
            { id: 'create-map' as const, label: 'Mạch Huế Map', icon: MapIcon },
            { id: 'create-mindmap' as const, label: 'Tạo Sơ đồ tư duy', icon: Plus },
            { id: 'create-podcast' as const, label: 'Thu Podcast Cố đô', icon: Mic },
          ].map((tab) => {
            const active = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  active ? 'text-white' : 'text-[#4a5a56] hover:text-[#142b36]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="tramhanh-workspace-pill"
                    transition={FIGMA_QUICK}
                    className="absolute inset-0 rounded-full bg-[#142b36]"
                  />
                )}
                {Icon && <Icon className="relative z-10 h-3.5 w-3.5" />}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      <AnimatePresence mode="wait">
        {/* TAB 1: Student Co-Creation Showcase & Rubric */}
        {activeTab === 'showcase' && (
          <motion.div
            key="tab-showcase"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={FIGMA_QUICK}
            className="mt-8 space-y-10"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1 rounded-full bg-[#f1ede4] p-1">
                {[
                  { id: 'all', label: 'Tất cả sản phẩm' },
                  { id: 'map', label: 'Mạch Huế Map' },
                  { id: 'mindmap', label: 'Sơ đồ tư duy' },
                  { id: 'podcast', label: 'Podcast Chuyện Cố đô' },
                ].map((tab) => {
                  const active = filterType === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() =>
                        setFilterType(tab.id as 'all' | 'map' | 'mindmap' | 'podcast')
                      }
                      className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                        active ? 'text-[#142b36]' : 'text-[#4f5d59] hover:text-[#142b36]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="tramhanh-filter-pill"
                          transition={FIGMA_QUICK}
                          className="absolute inset-0 rounded-full bg-white shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('create-map')}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#143B4D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1e5066] whitespace-nowrap"
                >
                  <Route className="h-3.5 w-3.5" />
                  Mở Mạch Huế Map
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('create-mindmap')}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#6B2D5C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#532047] whitespace-nowrap"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Tự vẽ Sơ đồ tư duy đa màu
                </button>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {filteredCreations.map((item) => {
                const isPlaying = playingPodcastId === item.id;
                return (
                  <motion.article
                    layout
                    key={item.id}
                    whileHover={{ y: -5, boxShadow: '0 18px 40px rgba(20, 43, 54, 0.1)' }}
                    transition={FIGMA_QUICK}
                    className="flex flex-col justify-between rounded-3xl border border-[#172d35]/12 bg-white p-6 shadow-xs"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#9c5947]">
                        <span className="font-semibold uppercase tracking-wider">
                          {item.type === 'map'
                            ? 'Mạch Huế Map'
                            : item.type === 'mindmap'
                              ? 'Sơ đồ tư duy'
                              : 'Podcast Chuyện Cố đô'}
                        </span>
                        <span className="font-mono text-[#5c7068] tabular-nums">
                          {item.durationLabel ??
                            (item.type === 'map'
                              ? `${item.mapRoute?.selectedIds?.length ?? 3} điểm nối`
                              : `${item.mindmapNodes?.length ?? 4} nhánh`)}
                        </span>
                      </div>

                      <h3 className="mt-2 font-serif text-lg font-semibold leading-snug text-[#142b36]">
                        {item.title}
                      </h3>
                      <div className="mt-1 text-xs text-[#5c7068]">
                        {item.authorName} · Lớp {item.className}
                      </div>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#4f5d59]">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-[#172d35]/10 pt-3.5">
                      <div className="mb-3 flex items-center justify-between text-[11px] font-mono text-[#5c7068] tabular-nums">
                        <span>Logic {item.rubricScores.logic}/5</span>
                        <span>Đa chiều {item.rubricScores.multiPerspective}/5</span>
                        <span>Giải pháp {item.rubricScores.solution}/5</span>
                      </div>

                      {item.type === 'map' ? (
                        <div className="flex gap-1.5">
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            onClick={() => {
                              setSelectedMapRecord(item);
                              setPreviewMapActiveId(
                                item.mapRoute?.selectedIds?.[0] ??
                                  item.mapRoute?.points?.[0]?.id ??
                                  ''
                              );
                            }}
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#143B4D] px-3 py-2 text-xs font-semibold text-white hover:bg-[#1e5066]"
                          >
                            <MapIcon className="h-3.5 w-3.5" />
                            Xem Bản đồ
                          </motion.button>
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            onClick={() => handleRemixMap(item)}
                            className="inline-flex items-center justify-center gap-1 rounded-full border border-[#172d35]/20 bg-[#faf8f4] px-3 py-2 text-xs font-semibold text-[#142b36] hover:bg-[#efeae0]"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            Sửa
                          </motion.button>
                        </div>
                      ) : item.type === 'mindmap' ? (
                        <div className="flex gap-1.5">
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            onClick={() => setSelectedMindmap(item)}
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#142b36] px-3 py-2 text-xs font-semibold text-white hover:bg-[#234554]"
                          >
                            <GitBranch className="h-3.5 w-3.5" />
                            Xem Sơ đồ
                          </motion.button>
                          <motion.button
                            type="button"
                            whileTap={{ scale: 0.96 }}
                            onClick={() => handleRemixMindmap(item)}
                            title="Mở sơ đồ này để tự chỉnh sửa"
                            className="inline-flex items-center justify-center gap-1 rounded-full border border-[#172d35]/20 bg-[#faf8f4] px-3 py-2 text-xs font-semibold text-[#142b36] hover:bg-[#efeae0]"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                            Sửa
                          </motion.button>
                        </div>
                      ) : (
                        <motion.button
                          type="button"
                          whileTap={{ scale: 0.96 }}
                          onClick={() => togglePlayPodcast(item)}
                          className={`inline-flex w-full items-center justify-center gap-1.5 rounded-full px-3 py-2 text-xs font-semibold text-white ${
                            isPlaying ? 'bg-[#9c5947]' : 'bg-[#142b36] hover:bg-[#234554]'
                          }`}
                        >
                          {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                          {isPlaying ? 'Đang phát Podcast · Dừng' : 'Nghe Podcast Chuyện Cố đô'}
                        </motion.button>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>

            {/* Research Rubric Framework */}
            <div className="rounded-3xl border border-[#172d35]/12 bg-[#f1ede4] p-6">
              <div className="flex flex-col justify-between gap-2 border-b border-[#172d35]/12 pb-4 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#9c5947]">
                    Rubric Đánh giá Năng lực Tư duy Phản biện
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#142b36]">
                    Chuẩn lượng giá sản phẩm học tập (Mindmap &amp; Podcast)
                  </h3>
                </div>
                <span className="text-xs text-[#5c7068]">Thang điểm 1–5 cho mỗi tiêu chí</span>
              </div>

              <div className="mt-4 grid gap-4 md:grid-cols-3">
                {RUBRIC_CRITERIA.map((r) => (
                  <motion.div
                    key={r.code}
                    whileHover={{ y: -3 }}
                    transition={FIGMA_QUICK}
                    className="rounded-2xl border border-[#172d35]/12 bg-white p-5"
                  >
                    <div className="font-mono text-xs font-semibold text-[#b78c50]">
                      Tiêu chí {r.code}
                    </div>
                    <h4 className="mt-1 font-serif text-lg font-semibold text-[#142b36]">
                      {r.name}
                    </h4>
                    <div className="text-[11px] font-medium text-[#9c5947]">{r.weight}</div>
                    <p className="mt-2 text-xs leading-relaxed text-[#4f5d59]">{r.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 2: 01. MẠCH HUẾ MAP | BẢN ĐỒ DI SẢN – MẠCH NỐI GIÁ TRỊ */}
        {activeTab === 'create-map' && (
          <motion.div
            key="tab-map"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={FIGMA_QUICK}
          >
            <MachHueMapStudio
              key={mapStudioKey}
              initialDoc={remixMapDoc}
              onPublishSuccess={() => {
                setRemixMapDoc(null);
                setActiveTab('showcase');
                onCreationPublished();
              }}
              onNotify={onNotify}
            />
          </motion.div>
        )}

        {/* TAB 2: Interactive Colorful & Sticker Mindmap Studio */}
        {activeTab === 'create-mindmap' && (
          <motion.div
            key="tab-mindmap"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={FIGMA_QUICK}
          >
            <MindmapStudio
              key={studioKey}
              initialDoc={remixDoc}
              onPublishSuccess={() => {
                setRemixDoc(null);
                setActiveTab('showcase');
                onCreationPublished();
              }}
              onNotify={onNotify}
            />
          </motion.div>
        )}

        {/* TAB 3: Podcast "Chuyện Cố đô" Studio */}
        {activeTab === 'create-podcast' && (
          <motion.form
            key="tab-podcast"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={FIGMA_QUICK}
            onSubmit={handlePublishPodcast}
            className="mt-8 grid gap-6 rounded-3xl border border-[#172d35]/15 bg-[#fbf9f5] p-6 lg:grid-cols-2"
          >
            <div className="space-y-3.5">
              <h3 className="font-serif text-2xl font-semibold text-[#142b36]">
                Phòng thu Podcast "Chuyện Cố đô" (3–5 phút)
              </h3>
              <p className="text-xs text-[#4f5d59]">
                Thu âm trực tiếp bằng micro hoặc biên tập kịch bản phản biện về di sản Huế.
              </p>

              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={podAuthor}
                  onChange={(e) => setPodAuthor(e.target.value)}
                  placeholder="Họ và tên học sinh"
                  className="rounded-xl border border-[#172d35]/20 bg-white px-3 py-2 text-xs"
                />
                <input
                  type="text"
                  value={podClass}
                  onChange={(e) => setPodClass(e.target.value)}
                  placeholder="Lớp (VD: 10A4)"
                  className="rounded-xl border border-[#172d35]/20 bg-white px-3 py-2 text-xs"
                />
              </div>

              <select
                value={podBookId}
                onChange={(e) => setPodBookId(e.target.value)}
                className="w-full rounded-xl border border-[#172d35]/20 bg-white px-3 py-2 text-xs"
              >
                {HERITAGE_ITEMS.map((b) => (
                  <option key={b.id} value={b.id}>
                    [{b.libCode}] {b.bookTitle}
                  </option>
                ))}
              </select>

              <input
                type="text"
                value={podTitle}
                onChange={(e) => setPodTitle(e.target.value)}
                placeholder='Tiêu đề tập Podcast (VD: Chuyện Cố đô: Lời ca châu ngọc trên sông Hương)'
                className="w-full rounded-xl border border-[#172d35]/20 bg-white px-3 py-2 text-xs"
              />

              <textarea
                rows={5}
                value={podScript}
                onChange={(e) => setPodScript(e.target.value)}
                placeholder="Nội dung / Kịch bản Podcast nêu luận điểm phản biện, dẫn chứng sách gốc và thông điệp gửi giới trẻ..."
                className="w-full rounded-xl border border-[#172d35]/20 bg-white p-3 text-xs leading-relaxed"
              />

              <button
                type="submit"
                disabled={podSubmitting}
                className="w-full rounded-full bg-[#142b36] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#234554] disabled:opacity-60"
              >
                {podSubmitting ? 'Đang phát hành...' : 'Đăng tải Podcast lên Kho Tri Thức'}
              </button>
            </div>

            {/* Audio Recorder Box */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#172d35]/12 bg-[#142b36] p-6 text-[#f6f0e4]">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#d5b77f]">
                  <Volume2 className="h-4 w-4" />
                  Ghi âm Giọng nói Trình duyệt
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#d5dcd7]">
                  Nhấn "Bắt đầu thu âm" để ghi lại phần bình luận 3–5 phút của bạn. Nếu không dùng micro,
                  hệ thống vẫn hỗ trợ phát lại kịch bản bằng giọng đọc trình duyệt.
                </p>

                <div className="mt-6 flex items-center justify-between rounded-xl border border-white/15 bg-[#1b3643] p-4">
                  <div className="font-mono text-2xl font-semibold text-[#d5b77f] tabular-nums">
                    {String(Math.floor(recordSeconds / 60)).padStart(2, '0')}:
                    {String(recordSeconds % 60).padStart(2, '0')}
                  </div>

                  {!recording ? (
                    <button
                      type="button"
                      onClick={startRecording}
                      className="inline-flex items-center gap-2 rounded-full bg-[#9c5947] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#b16652]"
                    >
                      <Mic className="h-4 w-4" />
                      Bắt đầu thu âm
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={stopRecording}
                      className="inline-flex items-center gap-2 rounded-full bg-[#b78c50] px-4 py-2.5 text-xs font-semibold text-[#142b36]"
                    >
                      <Square className="h-4 w-4" />
                      Dừng thu âm
                    </button>
                  )}
                </div>

                {recordedAudioUrl && (
                  <div className="mt-4 rounded-xl border border-[#d5b77f]/35 bg-[#1b3643] p-3">
                    <div className="mb-2 text-xs text-[#d5b77f]">Nghe lại bản thu của bạn:</div>
                    <audio controls src={recordedAudioUrl} className="h-9 w-full" />
                  </div>
                )}
              </div>

              <div className="mt-6 border-t border-white/15 pt-4 text-[11px] text-[#b9c4be]">
                Gợi ý cấu trúc Podcast 3–5 phút: (1) Giới thiệu di sản &amp; mã sách → (2) Đặt câu hỏi
                phản biện từ góc nhìn Kinh tế/Pháp luật → (3) Thông điệp hành động của thế hệ NTT.
              </div>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Mindmap Interactive Visual Modal */}
      <AnimatePresence>
        {selectedMindmap && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#09181e]/85 p-4"
            role="dialog"
            aria-modal="true"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedMindmap(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={FIGMA_QUICK}
              className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#172d35]/20 bg-[#fbf9f5] p-6 shadow-2xl"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#172d35]/12 pb-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#9c5947]">
                    Sơ đồ tư duy đồng kiến tạo · {selectedMindmap.authorName} ({selectedMindmap.className})
                  </div>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#142b36]">
                    {selectedMindmap.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#5c7068]">Tài liệu gốc: {selectedMindmap.bookTitle}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleRemixMindmap(selectedMindmap)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#6B2D5C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#532047]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Chỉnh sửa sơ đồ này
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedMindmap(null)}
                    aria-label="Đóng sơ đồ tư duy"
                    className="grid h-9 w-9 place-items-center rounded-full border border-[#172d35]/15 hover:bg-[#ebe6df]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-5">
                <MindmapCanvasView
                  doc={normalizeLegacyMindmap(
                    selectedMindmap.title,
                    selectedMindmap.bookId,
                    selectedMindmap.mindmapNodes ?? [],
                    {
                      centerColorId: selectedMindmap.centerColorId,
                      centerStickerId: selectedMindmap.centerStickerId,
                      centerX: selectedMindmap.centerX,
                      centerY: selectedMindmap.centerY,
                      canvasBg: selectedMindmap.canvasBg,
                      canvasStickers: selectedMindmap.canvasStickers,
                    }
                  )}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mạch Huế Map Interactive Preview Modal */}
      <AnimatePresence>
        {selectedMapRecord && selectedMapRecord.mapRoute && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#09181e]/85 p-4"
            role="dialog"
            aria-modal="true"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedMapRecord(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.96 }}
              transition={FIGMA_QUICK}
              className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-[#172d35]/20 bg-[#fbf9f5] p-6 shadow-2xl"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#172d35]/12 pb-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#6B2D5C]">
                    Mạch Huế Map · {selectedMapRecord.authorName} ({selectedMapRecord.className})
                  </div>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#142b36]">
                    {selectedMapRecord.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#5c7068]">
                    {selectedMapRecord.mapRoute.themeDesc}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleRemixMap(selectedMapRecord)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#6B2D5C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#532047]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Chỉnh sửa Mạch nối này
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedMapRecord(null)}
                    aria-label="Đóng bản đồ Mạch Huế"
                    className="grid h-9 w-9 place-items-center rounded-full border border-[#172d35]/15 hover:bg-[#ebe6df]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mt-5 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
                <MachHueLeafletView
                  points={selectedMapRecord.mapRoute.points}
                  selectedIds={selectedMapRecord.mapRoute.selectedIds}
                  activePointId={previewMapActiveId}
                  onSelectPoint={setPreviewMapActiveId}
                  heightClass="h-[380px]"
                />
                {(() => {
                  const pt =
                    selectedMapRecord.mapRoute.points.find((p) => p.id === previewMapActiveId) ??
                    selectedMapRecord.mapRoute.points[0];
                  if (!pt) return null;
                  return (
                    <div className="flex flex-col justify-between rounded-2xl border border-[#172d35]/12 bg-white p-4 text-xs">
                      <div className="space-y-2.5">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="text-[11px] font-bold uppercase tracking-wider text-[#6B2D5C]">
                              Điểm di sản đang xem
                            </div>
                            <h4 className="mt-0.5 font-serif text-lg font-semibold text-[#142b36]">
                              {pt.name}
                            </h4>
                            <p className="text-[11px] text-[#5c7068]">{pt.ward}</p>
                          </div>
                          <QRCodeSVG value={pt.qrUrl} size={56} fgColor="#142b36" bgColor="#ffffff" />
                        </div>
                        <p className="leading-relaxed text-[#384845]">
                          <strong className="text-[#142b36]">Khảo cứu: </strong>
                          {pt.researchContent}
                        </p>
                        <p className="leading-relaxed text-[#384845]">
                          <strong className="text-[#142b36]">Giá trị nổi bật: </strong>
                          {pt.highlightValue}
                        </p>
                        {pt.pastVsPresent && (
                          <p className="leading-relaxed text-[#384845]">
                            <strong className="text-[#142b36]">Đối chiếu Huế xưa – Huế nay: </strong>
                            {pt.pastVsPresent}
                          </p>
                        )}
                        <p className="rounded-xl bg-[#f4efe4] p-2.5 leading-relaxed text-[#142b36]">
                          <strong>Góc nhìn người đọc: </strong>
                          {pt.readerPerspective}
                        </p>
                      </div>
                      <p className="mt-3 border-t border-[#172d35]/10 pt-2 text-[11px] italic text-[#5c7068]">
                        Nguồn: {pt.citation}
                      </p>
                    </div>
                  );
                })()}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
