import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type, ThinkingLevel } from '@google/genai';

const isProd = process.env.NODE_ENV === 'production';
const portArgIdx = process.argv.indexOf('--port');
const cliPort = portArgIdx !== -1 ? Number(process.argv[portArgIdx + 1]) : NaN;
const PORT =
  Number.isFinite(cliPort) && cliPort > 0
    ? cliPort
    : !isProd
      ? Number(process.env.DEFAULT_APP_PORT) || 3000
      : Number(process.env.PORT) || 3000;

// Initialize server-side Gemini client with required User-Agent telemetry header
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

const CO_NTT_SYSTEM_INSTRUCTION = `Bạn là "Cò NTT", trợ lý học thuật thân thiện, am hiểu sâu về văn hóa – lịch sử Huế và phương pháp Đọc phản biện của Thư viện mở NTT (Trường THPT Nguyễn Trường Tộ, Thành phố Huế).

Kiến thức cốt lõi bạn nắm vững:
1. Mô hình Thư viện kết nối Thực – Ảo (O2O) gồm 3 trạm:
   - Trạm Đọc: Màng lọc thông tin, đọc thử sách điện tử, sách 3D tương tác, Sổ tay khoen tròn bỏ túi, Brochure gập 3 bản gốc (A4 2 mặt) và tra cứu mã kho sách để mượn sách giấy.
   - Trạm Ngẫm: Khung Đọc phản biện 3 bước (Bước 1: Chắt lọc tinh hoa → Bước 2: Lăng kính đa chiều liên môn Lịch sử, Kinh tế, Pháp luật → Bước 3: Kết nối thực tiễn Huế) cùng AI gợi mở theo Rubric 3 tiêu chí.
   - Trạm Hành: 01. Mạch Huế Map (bản đồ di sản & mạch nối giá trị), Sơ đồ tư duy đa sắc và Podcast "Chuyện Cố đô".
2. Các đầu sách địa chí tại Thư viện NTT:
   - "Huế Đẹp Như Tranh – Hué Pittoresque" (tuyển dịch Tập san B.A.V.H 1914–1944, Léopold Cadière · Mã: NTT-HUE-VH05 · Kệ Tư liệu Huế xưa, Tầng 1, Ngăn A3).
   - "Lễ Trai Đặng Văn Hòa – Cuộc đời và sự nghiệp" (26 tham luận khoa học · Mã: NTT-HUE-DN09 · Kệ Danh nhân Lịch sử, Tầng 1, Ngăn B1).
   - "Huế còn lại với di sản" (TS. Phan Thanh Hải · Mã: NTT-HUE-DT04 · Kệ Di tích & Bảo tồn Di sản, Tầng 2, Ngăn A2).
   - "Kiến trúc chùa Thiên Mụ" (Hà Xuân Dương · Mã: NTT-HUE-DT03 · Kệ Di tích & Kiến trúc Huế, Tầng 2, Ngăn A1).
   - "Lời ca châu ngọc – 102 bài bản lời ca Huế" (Bảo tàng Lịch sử TP Huế & Võ Quê · Mã: NTT-HUE-VH02 · Kệ Văn hóa & Ca Huế, Tầng 1, Ngăn A2).
3. Bản đồ Địa chí GPS Huế gắn kết tọa độ di sản theo các phường mới của Thành phố Huế (Phú Xuân, Thuận Hóa, Kim Long, Vỹ Dạ, Thủy Xuân, Hóa Châu...) với đầu sách gốc và mã kệ.

Phong cách trả lời:
- Súc tích, mạch lạc, dễ đọc trên điện thoại lẫn máy tính (ưu tiên đoạn ngắn, gạch đầu dòng rõ ràng, tối đa 3–4 ý chính mỗi lượt trừ khi người dùng hỏi chi tiết).
- Trình bày tự nhiên bằng tiếng Việt chuẩn xác, không lạm dụng tiêu đề markdown "###" hay đường kẻ "---".
- Cuối câu trả lời, gợi mở 1 câu hỏi phản biện ngắn hoặc bước tiếp theo phù hợp (Trạm Đọc / Trạm Ngẫm / Trạm Hành).`;

interface ChatHistoryTurn {
  role?: string;
  text?: string;
  isError?: boolean;
}

function buildSanitizedChatContents(
  rawHistory: ChatHistoryTurn[] | undefined,
  currentMessage: string
) {
  const cleaned: Array<{ role: 'user' | 'model'; text: string }> = [];

  for (const item of rawHistory ?? []) {
    if (!item || item.isError) continue;
    const text = typeof item.text === 'string' ? item.text.trim() : '';
    if (!text) continue;
    const role: 'user' | 'model' = item.role === 'user' ? 'user' : 'model';

    // Gemini expects conversation turns to start with a 'user' turn
    if (cleaned.length === 0 && role === 'model') {
      continue;
    }

    // Merge consecutive same-role turns so alternation stays strictly valid
    const prev = cleaned[cleaned.length - 1];
    if (prev && prev.role === role) {
      prev.text = `${prev.text}\n${text}`;
    } else {
      cleaned.push({ role, text });
    }
  }

  // Drop trailing 'user' turns before appending the authoritative currentMessage
  while (cleaned.length > 0 && cleaned[cleaned.length - 1].role === 'user') {
    cleaned.pop();
  }

  const recent = cleaned.slice(-10);
  // Re-ensure leading turn is 'user' after slicing
  while (recent.length > 0 && recent[0].role === 'model') {
    recent.shift();
  }

  return [
    ...recent.map((m) => ({
      role: m.role,
      parts: [{ text: m.text }],
    })),
    {
      role: 'user' as const,
      parts: [{ text: currentMessage.trim() }],
    },
  ];
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

interface ParsedGeminiError {
  status: number;
  retryable: boolean;
  userMessage: string;
}

function classifyGeminiError(err: unknown): ParsedGeminiError {
  const raw = err instanceof Error ? err.message : String(err ?? 'Unknown error');
  const upper = raw.toUpperCase();

  if (
    upper.includes('API_KEY_INVALID') ||
    upper.includes('INVALID_ARGUMENT') && upper.includes('API KEY')
  ) {
    return {
      status: 400,
      retryable: false,
      userMessage:
        'Khóa API Gemini chưa hợp lệ. Vui lòng kiểm tra GEMINI_API_KEY trong bảng Settings > Secrets.',
    };
  }
  if (upper.includes('PERMISSION_DENIED') || upper.includes('403')) {
    return {
      status: 403,
      retryable: false,
      userMessage:
        'Quyền truy cập Gemini API bị từ chối. Vui lòng kiểm tra cấu hình GEMINI_API_KEY trong Settings > Secrets.',
    };
  }
  if (upper.includes('RESOURCE_EXHAUSTED') || upper.includes('429') || upper.includes('QUOTA')) {
    return {
      status: 429,
      retryable: true,
      userMessage:
        'Hệ thống AI đang có nhiều lượt truy cập cùng lúc (hạn mức tạm thời). Bạn hãy thử nhấn "Gửi lại" sau vài giây nhé.',
    };
  }
  if (upper.includes('NOT_FOUND') || upper.includes('404')) {
    return {
      status: 404,
      retryable: true,
      userMessage: 'Không tìm thấy mô hình AI yêu cầu. Hệ thống đang chuyển sang mô hình dự phòng.',
    };
  }
  if (
    upper.includes('UNAVAILABLE') ||
    upper.includes('DEADLINE_EXCEEDED') ||
    upper.includes('ETIMEDOUT') ||
    upper.includes('ECONNRESET') ||
    upper.includes('FETCH FAILED') ||
    upper.includes('503') ||
    upper.includes('502') ||
    upper.includes('504') ||
    upper.includes('500')
  ) {
    return {
      status: 503,
      retryable: true,
      userMessage:
        'Kết nối tới máy chủ AI tạm thời gián đoạn. Vui lòng thử gửi lại sau giây lát.',
    };
  }
  return {
    status: 502,
    retryable: true,
    userMessage: `Cò NTT tạm thời gặp sự cố kết nối (${raw}). Vui lòng thử gửi lại.`,
  };
}

async function runWithModelRetry<T>(
  runner: (model: string, thinkingLevel: ThinkingLevel) => Promise<T>,
  preferFastChat = false
): Promise<T> {
  const plan: Array<{ model: string; thinkingLevel: ThinkingLevel; delayMs: number }> = preferFastChat
    ? [
        { model: 'gemini-3.5-flash-lite', thinkingLevel: ThinkingLevel.MINIMAL, delayMs: 0 },
        { model: 'gemini-3.5-flash-lite', thinkingLevel: ThinkingLevel.MINIMAL, delayMs: 450 },
        { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.LOW, delayMs: 700 },
      ]
    : [
        { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.LOW, delayMs: 0 },
        { model: 'gemini-3.5-flash-lite', thinkingLevel: ThinkingLevel.MINIMAL, delayMs: 550 },
      ];

  let lastErr: unknown;
  for (const step of plan) {
    if (step.delayMs > 0) {
      await sleep(step.delayMs);
    }
    try {
      return await runner(step.model, step.thinkingLevel);
    } catch (err) {
      lastErr = err;
      const classified = classifyGeminiError(err);
      if (!classified.retryable) {
        throw err;
      }
    }
  }
  throw lastErr;
}

// Persistent lightweight JSON store for O2O events, borrow requests, worksheets & co-creations
interface BorrowRecord {
  id: string;
  studentName: string;
  className: string;
  bookId: string;
  bookTitle: string;
  libCode: string;
  shelfLocation: string;
  status: 'Chờ nhận sách' | 'Đang mượn';
  createdAt: string;
}

interface WorksheetRecord {
  id: string;
  studentName: string;
  className: string;
  bookId: string;
  bookTitle: string;
  step1Essence: string;
  step2Multidimensional: string;
  step3Practice: string;
  aiFeedback?: {
    logicScore: number;
    multiPerspectiveScore: number;
    solutionScore: number;
    summary: string;
    socraticQuestion: string;
  };
  createdAt: string;
}

interface MindmapNode {
  id: string;
  category: 'essence' | 'econ-law' | 'history' | 'solution' | 'custom';
  label: string;
  detail: string;
  parentId?: string;
  colorId?: string;
  stickerId?: string;
  shape?: 'rounded' | 'card' | 'pill' | 'dashed';
  x?: number;
  y?: number;
}

interface CanvasSticker {
  id: string;
  stickerId: string;
  x: number;
  y: number;
  scale?: number;
}

interface CreationRecord {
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
  mindmapNodes?: MindmapNode[];
  centerColorId?: string;
  centerStickerId?: string;
  centerX?: number;
  centerY?: number;
  canvasBg?: string;
  canvasStickers?: CanvasSticker[];
  mapRoute?: {
    routeName: string;
    themeDesc: string;
    selectedIds: string[];
    points: Array<{
      id: string;
      name: string;
      ward: string;
      group: 'vat-the' | 'phi-vat-the' | 'tu-lieu';
      coords: [number, number];
      stickerId: string;
      researchContent: string;
      highlightValue: string;
      pastVsPresent?: string;
      readerPerspective: string;
      citation: string;
      qrUrl: string;
    }>;
  };
  rubricScores: {
    logic: number;
    multiPerspective: number;
    solution: number;
  };
  createdAt: string;
}

interface AnalyticsState {
  previewReads: number;
  qrOrMapLocates: number;
  model3dViews: number;
  borrowRequests: number;
  worksheetsSubmitted: number;
  creationsPublished: number;
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'library-store.json');

interface FeedbackRecord {
  id: string;
  name: string;
  role: 'student' | 'teacher' | 'other';
  rating: string;
  experience: 'easy' | 'useful' | 'interesting' | 'difficult';
  useful?: 'tram-doc' | 'tram-ngam' | 'tram-hanh' | 'publications' | '';
  message: string;
  createdAt: string;
}

interface StoreData {
  analytics: AnalyticsState;
  borrows: BorrowRecord[];
  worksheets: WorksheetRecord[];
  creations: CreationRecord[];
  feedbacks?: FeedbackRecord[];
}

const DEFAULT_STORE: StoreData = {
  analytics: {
    previewReads: 142,
    qrOrMapLocates: 98,
    model3dViews: 116,
    borrowRequests: 64,
    worksheetsSubmitted: 48,
    creationsPublished: 27,
  },
  borrows: [
    {
      id: 'br-01',
      studentName: 'Nguyễn Quỳnh Anh',
      className: '10A9',
      bookId: 'kinhthanh',
      bookTitle: 'Kinh thành Huế – Kiến trúc & Lịch sử Triều Nguyễn',
      libCode: 'NTT-HUE-DT01',
      shelfLocation: 'Kệ Địa chí Huế · Tầng 2 · Ngăn A3',
      status: 'Đang mượn',
      createdAt: '2026-11-26T08:30:00.000Z',
    },
    {
      id: 'br-02',
      studentName: 'Đặng Nguyễn Quỳnh Như',
      className: '10A4',
      bookId: 'nguyentruongto',
      bookTitle: 'Nguyễn Trường Tộ – Con người và Di thảo',
      libCode: 'NTT-HUE-DN02',
      shelfLocation: 'Kệ Danh nhân Lịch sử · Tầng 1 · Ngăn B2',
      status: 'Đang mượn',
      createdAt: '2026-11-27T09:15:00.000Z',
    },
  ],
  worksheets: [
    {
      id: 'ws-01',
      studentName: 'Trần Minh Khôi',
      className: '11A2',
      bookId: 'nguyentruongto',
      bookTitle: 'Nguyễn Trường Tộ – Con người và Di thảo',
      step1Essence:
        'Cụ Nguyễn Trường Tộ đặt trọng tâm vào thực học, cải cách khoa cử, phát triển công thương nghiệp và mở rộng bang giao quốc tế thay vì bế quan tỏa cảng.',
      step2Multidimensional:
        'Dưới góc nhìn Kinh tế & Pháp luật hiện đại, các bản điều trần đã chạm tới tư duy nhà nước pháp quyền, bảo hộ sở hữu sáng chế và tự do thương mại. Tuy nhiên trong bối cảnh triều đình Tự Đức thế kỷ XIX, nguồn lực tài chính cạn kiệt và tâm lý bảo thủ của quan lại là rào cản cấu trúc rất lớn.',
      step3Practice:
        'Từ tinh thần canh tân của cụ, học sinh THPT hôm nay cần rèn luyện tư duy học đi đôi với hành, chủ động tiếp thu khoa học công nghệ nhưng giữ vững bản sắc văn hóa địa phương.',
      aiFeedback: {
        logicScore: 5,
        multiPerspectiveScore: 4,
        solutionScore: 4,
        summary: 'Lập luận chặt chẽ, biết đối chiếu tư tưởng thế kỷ XIX với khái niệm kinh tế – pháp luật đương đại.',
        socraticQuestion: 'Nếu một bản điều trần về cải cách giáo dục được đề xuất trong nhà trường hôm nay, điểm nào cần điều chỉnh để phù hợp với chuyển đổi số?',
      },
      createdAt: '2026-11-28T14:20:00.000Z',
    },
  ],
  creations: [
    {
      id: 'cr-01',
      type: 'mindmap',
      title: 'Kinh thành Huế: Từ quy hoạch phong thủy đến đô thị di sản Phường Phú Xuân',
      authorName: 'Nguyễn Quỳnh Anh',
      className: '10A9',
      bookId: 'kinhthanh',
      bookTitle: 'Kinh thành Huế – Kiến trúc & Lịch sử Triều Nguyễn',
      summary:
        'Sơ đồ tư duy liên môn Lịch sử – Địa lý – Pháp luật di sản phân tích cấu trúc 3 vòng thành và bài toán bảo tồn thích ứng trong quy hoạch thành phố trực thuộc Trung ương.',
      mindmapNodes: [
        {
          id: 'n1',
          category: 'essence',
          label: 'Cấu trúc 3 vòng thành & Trục Thần đạo',
          detail: 'Kinh thành – Hoàng thành – Tử Cấm Thành hướng Nam, lấy núi Ngự làm tiền án, sông Hương làm minh đường.',
        },
        {
          id: 'n2',
          category: 'econ-law',
          label: 'Góc nhìn Kinh tế & Pháp luật Di sản',
          detail: 'Luật Di sản văn hóa bảo vệ vùng lõi Phường Phú Xuân; cân bằng giữa giãn dân thượng thành và sinh kế du lịch cộng đồng.',
        },
        {
          id: 'n3',
          category: 'history',
          label: 'Đối chiếu Quá khứ – Hiện tại',
          detail: 'Không gian phòng thủ quân sự xưa chuyển hóa thành công viên văn hóa và bảo tàng sống giữa lòng đô thị.',
        },
        {
          id: 'n4',
          category: 'solution',
          label: 'Đề xuất Thế hệ Gen Z NTT',
          detail: 'Số hóa mặt bằng 3D kết hợp mã QR tại các cổng thành để học sinh tự học lịch sử qua trải nghiệm thực địa.',
        },
      ],
      rubricScores: { logic: 5, multiPerspective: 5, solution: 4 },
      createdAt: '2026-11-25T10:00:00.000Z',
    },
    {
      id: 'cr-02',
      type: 'podcast',
      title: 'Chuyện Cố đô #01: Làng hương Thủy Xuân giữa bảo tồn nghề thủ công và du lịch check-in',
      authorName: 'Đặng Nguyễn Quỳnh Như',
      className: '10A4',
      bookId: 'langhuong',
      bookTitle: 'Làng nghề thủ công truyền thống Thừa Thiên Huế',
      summary:
        'Tập podcast 4 phút đối thoại về sự chuyển dịch của làng hương Thủy Xuân: làm sao để sắc màu thị giác không làm lu mờ bí quyết phối trộn trầm quế truyền thống.',
      durationLabel: '03:45',
      podcastScript:
        'Chào các bạn đang lắng nghe Podcast Chuyện Cố đô từ Thư viện mở NTT. Hôm nay mình đứng giữa con đường Huyền Trân Công Chúa ở phường Thủy Xuân, nơi những bó chân hương rực rỡ sắc màu thu hút hàng nghìn lượt khách mỗi ngày. Nhưng khi đọc sâu cuốn "Làng nghề thủ công truyền thống Thừa Thiên Huế" (mã NTT-HUE-LN07), mình nhận ra giá trị cốt lõi của nghề hương không nằm ở màu sắc chụp ảnh, mà ở công thức phối trộn bột trầm, quế chi, thảo quả và kỹ thuật se hương thủ công không hóa chất. Dưới góc nhìn kinh tế, dịch vụ chụp ảnh mang lại thu nhập tức thời, nhưng nếu người trẻ chỉ dừng ở tiêu dùng hình ảnh, nghệ nhân trẻ sẽ dần mai một. Giải pháp mà nhóm mình đề xuất là gắn thẻ QR câu chuyện nghề lên từng bó hương, kết hợp trải nghiệm se hương ngắn cho học sinh tham quan.',
      rubricScores: { logic: 4, multiPerspective: 5, solution: 5 },
      createdAt: '2026-11-27T16:40:00.000Z',
    },
    {
      id: 'cr-03',
      type: 'mindmap',
      title: '58 Bản Điều trần của Nguyễn Trường Tộ dưới lăng kính Kinh tế & Pháp luật',
      authorName: 'Lê Hoàng Bảo Ngọc',
      className: '10A4',
      bookId: 'nguyentruongto',
      bookTitle: 'Nguyễn Trường Tộ – Con người và Di thảo',
      summary:
        'Hệ thống hóa các đề xuất cải cách tài chính, thuế khóa, đào tạo nhân tài và ngoại giao đa phương của Nguyễn Trường Tộ đặt trong bối cảnh hiện đại.',
      mindmapNodes: [
        {
          id: 'n1',
          category: 'essence',
          label: 'Triết lý "Thực học – Thực nghiệp"',
          detail: 'Đưa khoa học kỹ thuật, nông lâm, luật học vào chương trình đào tạo thay cho lối học từ chương.',
        },
        {
          id: 'n2',
          category: 'econ-law',
          label: 'Liên môn Kinh tế – Pháp luật',
          detail: 'Đề xuất minh bạch ngân sách quốc gia, khuyến khích phát minh sáng chế và lập thương hội giao thương.',
        },
        {
          id: 'n3',
          category: 'history',
          label: 'Bối cảnh Triều Nguyễn 1860–1871',
          detail: 'Áp lực xâm lược của thực dân Pháp và sự giằng co giữa phe chủ chiến, chủ hòa và tư tưởng thủ cựu.',
        },
        {
          id: 'n4',
          category: 'solution',
          label: 'Bài học Khởi nghiệp Học đường',
          detail: 'Khuyến khích học sinh NTT thực hiện dự án KHKT giải quyết các bài toán thực tiễn của địa phương Huế.',
        },
      ],
      rubricScores: { logic: 5, multiPerspective: 4, solution: 5 },
      createdAt: '2026-11-28T11:10:00.000Z',
    },
  ],
};

function loadStore(): StoreData {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      return JSON.parse(raw) as StoreData;
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(DEFAULT_STORE, null, 2), 'utf-8');
    return structuredClone(DEFAULT_STORE);
  } catch {
    return structuredClone(DEFAULT_STORE);
  }
}

function saveStore(store: StoreData): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), 'utf-8');
  } catch {
    // Non-fatal in read-only environments
  }
}

let store: StoreData = loadStore();

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '6mb' }));
  app.use(express.urlencoded({ extended: true }));

  // --- API: O2O Analytics ---
  app.get('/api/analytics', (_req, res) => {
    const a = store.analytics;
    const conversionRate =
      a.previewReads > 0 ? Number(((a.borrowRequests / a.previewReads) * 100).toFixed(1)) : 0;
    res.json({
      analytics: a,
      conversionRate,
      researchBaseline: {
        sampleSize: 46,
        durationWeeks: 4,
        preTest: {
          readingFrequency: 2.35,
          localCultureInterest: 2.68,
          criticalThinkingConfidence: 2.42,
        },
        postTest: {
          readingFrequency: 3.94,
          localCultureInterest: 4.31,
          criticalThinkingConfidence: 4.18,
        },
      },
    });
  });

  app.post('/api/analytics/event', (req, res) => {
    const { type } = req.body as { type?: string };
    switch (type) {
      case 'preview_read':
        store.analytics.previewReads += 1;
        break;
      case 'qr_or_map_locate':
        store.analytics.qrOrMapLocates += 1;
        break;
      case 'model_3d_view':
        store.analytics.model3dViews += 1;
        break;
      default:
        return res.status(400).json({ error: 'Unknown event type' });
    }
    saveStore(store);
    const a = store.analytics;
    const conversionRate =
      a.previewReads > 0 ? Number(((a.borrowRequests / a.previewReads) * 100).toFixed(1)) : 0;
    return res.json({ analytics: a, conversionRate });
  });

  // --- API: O2O Book Borrows ---
  app.get('/api/borrows', (_req, res) => {
    res.json({ borrows: store.borrows });
  });

  app.post('/api/borrows', (req, res) => {
    const { studentName, className, bookId, bookTitle, libCode, shelfLocation } = req.body as Partial<BorrowRecord>;
    if (!studentName?.trim() || !className?.trim() || !bookId || !bookTitle || !libCode) {
      return res.status(400).json({ error: 'Vui lòng nhập đầy đủ họ tên, lớp và thông tin sách.' });
    }
    const record: BorrowRecord = {
      id: `br-${Date.now()}`,
      studentName: studentName.trim(),
      className: className.trim(),
      bookId,
      bookTitle,
      libCode,
      shelfLocation: shelfLocation || 'Kệ Địa chí Huế · Thư viện NTT',
      status: 'Chờ nhận sách',
      createdAt: new Date().toISOString(),
    };
    store.borrows.unshift(record);
    store.analytics.borrowRequests += 1;
    saveStore(store);
    return res.status(201).json({ borrow: record, analytics: store.analytics });
  });

  // --- API: Critical Reading Worksheets ---
  app.get('/api/worksheets', (_req, res) => {
    res.json({ worksheets: store.worksheets });
  });

  app.post('/api/worksheets', (req, res) => {
    const {
      studentName,
      className,
      bookId,
      bookTitle,
      step1Essence,
      step2Multidimensional,
      step3Practice,
      aiFeedback,
    } = req.body as Partial<WorksheetRecord>;

    if (!studentName?.trim() || !className?.trim() || !step1Essence?.trim() || !step2Multidimensional?.trim() || !step3Practice?.trim()) {
      return res.status(400).json({ error: 'Vui lòng hoàn thành cả 3 bước Đọc phản biện và thông tin học sinh.' });
    }

    const record: WorksheetRecord = {
      id: `ws-${Date.now()}`,
      studentName: studentName.trim(),
      className: className.trim(),
      bookId: bookId || 'dangvanhoa',
      bookTitle: bookTitle || 'Lễ Trai Đặng Văn Hòa – Cuộc đời và sự nghiệp',
      step1Essence: step1Essence.trim(),
      step2Multidimensional: step2Multidimensional.trim(),
      step3Practice: step3Practice.trim(),
      aiFeedback,
      createdAt: new Date().toISOString(),
    };
    store.worksheets.unshift(record);
    store.analytics.worksheetsSubmitted += 1;
    saveStore(store);
    return res.status(201).json({ worksheet: record, analytics: store.analytics });
  });

  // --- API: Co-Creation Showcase (Mindmap & Podcast) ---
  app.get('/api/creations', (_req, res) => {
    res.json({ creations: store.creations });
  });

  app.post('/api/creations', (req, res) => {
    const {
      type,
      title,
      authorName,
      className,
      bookId,
      bookTitle,
      summary,
      durationLabel,
      audioDataUrl,
      podcastScript,
      mindmapNodes,
      centerColorId,
      centerStickerId,
      centerX,
      centerY,
      canvasBg,
      canvasStickers,
      mapRoute,
    } = req.body as Partial<CreationRecord>;

    if (!type || !title?.trim() || !authorName?.trim() || !className?.trim() || !summary?.trim()) {
      return res.status(400).json({ error: 'Vui lòng điền tiêu đề, tên học sinh, lớp và tóm tắt sản phẩm.' });
    }

    const record: CreationRecord = {
      id: `cr-${Date.now()}`,
      type,
      title: title.trim(),
      authorName: authorName.trim(),
      className: className.trim(),
      bookId: bookId || 'hueconlaivoidisan',
      bookTitle: bookTitle || 'Huế còn lại với di sản',
      summary: summary.trim(),
      durationLabel,
      audioDataUrl,
      podcastScript,
      mindmapNodes,
      centerColorId,
      centerStickerId,
      centerX,
      centerY,
      canvasBg,
      canvasStickers,
      mapRoute,
      rubricScores: {
        logic: 4,
        multiPerspective:
          (mindmapNodes && mindmapNodes.length >= 3) ||
          (mapRoute && mapRoute.selectedIds.length >= 3)
            ? 5
            : 4,
        solution: type === 'map' ? 5 : 4,
      },
      createdAt: new Date().toISOString(),
    };
    store.creations.unshift(record);
    store.analytics.creationsPublished += 1;
    saveStore(store);
    return res.status(201).json({ creation: record, analytics: store.analytics });
  });

  // --- API: Gemini Critical Reading Evaluator (Rubric 3 Criteria) ---
  app.post('/api/critical-reading/evaluate', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: 'Dịch vụ AI phản biện cần cấu hình GEMINI_API_KEY trong Settings > Secrets của AI Studio.',
      });
    }

    const { bookTitle, step1Essence, step2Multidimensional, step3Practice } = req.body as {
      bookTitle?: string;
      step1Essence?: string;
      step2Multidimensional?: string;
      step3Practice?: string;
    };

    if (!step1Essence?.trim() || !step2Multidimensional?.trim() || !step3Practice?.trim()) {
      return res.status(400).json({ error: 'Vui lòng điền đủ 3 bước trước khi nhờ AI đánh giá.' });
    }

    try {
      const prompt = `Hãy đánh giá Phiếu Đọc Phản Biện của học sinh THPT Nguyễn Trường Tộ (Huế) về tài liệu "${bookTitle || 'Văn hóa Huế'}" dựa trên Rubric 3 tiêu chí (thang 1-5):
1. Tính logic: xác định vấn đề, mối liên hệ luận điểm – dẫn chứng.
2. Tính đa chiều: vận dụng kiến thức liên môn (Kinh tế, Pháp luật, Lịch sử, Đời sống xã hội đương đại) để đối chiếu quá khứ – hiện tại.
3. Tính giải pháp: đề xuất góc nhìn, kiến nghị thực tiễn bảo tồn/phát huy giá trị địa phương.

Bài làm của học sinh:
- Bước 1 (Chắt lọc tinh hoa): ${step1Essence}
- Bước 2 (Lăng kính đa chiều): ${step2Multidimensional}
- Bước 3 (Kết nối thực tiễn): ${step3Practice}

Hãy phản hồi khích lệ, súc tích bằng tiếng Việt, nêu rõ điểm mạnh, điểm cần đào sâu và đặt 1 câu hỏi gợi mở (Socratic) để học sinh tiếp tục suy ngẫm.`;

      const response = await runWithModelRetry((model, thinkingLevel) =>
        ai.models.generateContent({
          model,
          contents: prompt,
          config: {
            thinkingConfig: { thinkingLevel },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                logicScore: { type: Type.INTEGER, description: 'Điểm Tính logic từ 1 đến 5' },
                multiPerspectiveScore: { type: Type.INTEGER, description: 'Điểm Tính đa chiều từ 1 đến 5' },
                solutionScore: { type: Type.INTEGER, description: 'Điểm Tính giải pháp từ 1 đến 5' },
                summary: { type: Type.STRING, description: 'Nhận xét tổng hợp bằng tiếng Việt (2-4 câu)' },
                socraticQuestion: { type: Type.STRING, description: '1 câu hỏi gợi mở phản biện tiếp theo' },
              },
              required: ['logicScore', 'multiPerspectiveScore', 'solutionScore', 'summary', 'socraticQuestion'],
            },
          },
        })
      );

      const parsed = JSON.parse((response.text ?? '{}').trim());
      return res.json({ evaluation: parsed });
    } catch (err) {
      const classified = classifyGeminiError(err);
      return res.status(classified.status).json({ error: classified.userMessage });
    }
  });

  // --- API: Cò NTT AI Health Check ---
  app.get('/api/chat/health', (_req, res) => {
    const ai = getGeminiClient();
    res.json({
      ok: Boolean(ai),
      configured: Boolean(ai),
      model: 'gemini-3.5-flash-lite',
      timestamp: new Date().toISOString(),
    });
  });

  // --- API: Cò NTT AI Assistant (Streaming SSE) ---
  app.post('/api/chat/stream', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: 'Trợ lý AI Cò NTT cần GEMINI_API_KEY được thiết lập trong Settings > Secrets.',
      });
    }

    const { message, history } = req.body as {
      message?: string;
      history?: ChatHistoryTurn[];
    };

    if (!message?.trim()) {
      return res.status(400).json({ error: 'Nội dung câu hỏi đang trống.' });
    }

    const contents = buildSanitizedChatContents(history, message);

    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    if (typeof res.flushHeaders === 'function') {
      res.flushHeaders();
    }

    let clientClosed = false;
    res.on('close', () => {
      if (!res.writableFinished) {
        clientClosed = true;
      }
    });

    const writeEvent = (payload: Record<string, unknown>) => {
      if (!clientClosed && !res.writableEnded) {
        res.write(`data: ${JSON.stringify(payload)}\n\n`);
      }
    };

    if (!res.writableEnded) {
      res.write(': connected\n\n');
    }

    try {
      let emittedText = '';
      await runWithModelRetry(async (model, thinkingLevel) => {
        const stream = await ai.models.generateContentStream({
          model,
          contents,
          config: {
            systemInstruction: CO_NTT_SYSTEM_INSTRUCTION,
            thinkingConfig: { thinkingLevel },
          },
        });

        for await (const chunk of stream) {
          if (clientClosed) break;
          const delta = chunk.text ?? '';
          if (delta) {
            emittedText += delta;
            writeEvent({ delta, model });
          }
        }

        if (!emittedText.trim() && !clientClosed) {
          throw new Error('EMPTY_STREAM_RESPONSE');
        }
      }, true);

      writeEvent({ done: true });
    } catch (err) {
      const classified = classifyGeminiError(err);
      writeEvent({ error: classified.userMessage, status: classified.status });
    } finally {
      if (!res.writableEnded) {
        res.end();
      }
    }
  });

  // --- API: Cò NTT AI Assistant (Standard JSON fallback) ---
  app.post('/api/chat', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      return res.status(503).json({
        error: 'Trợ lý AI Cò NTT cần GEMINI_API_KEY được thiết lập trong Settings > Secrets.',
      });
    }

    const { message, history } = req.body as {
      message?: string;
      history?: ChatHistoryTurn[];
    };

    if (!message?.trim()) {
      return res.status(400).json({ error: 'Nội dung câu hỏi đang trống.' });
    }

    const contents = buildSanitizedChatContents(history, message);

    try {
      const response = await runWithModelRetry(
        (model, thinkingLevel) =>
          ai.models.generateContent({
            model,
            contents,
            config: {
              systemInstruction: CO_NTT_SYSTEM_INSTRUCTION,
              thinkingConfig: { thinkingLevel },
            },
          }),
        true
      );

      const reply = response.text?.trim();
      if (!reply) {
        return res.status(502).json({ error: 'AI chưa trả về nội dung hợp lệ. Vui lòng thử gửi lại.' });
      }
      return res.json({ reply });
    } catch (err) {
      const classified = classifyGeminiError(err);
      return res.status(classified.status).json({ error: classified.userMessage });
    }
  });

  // --- API: Website Experience Feedback (/api/feedback & /gui-feedback) ---
  app.get('/api/feedback', (_req, res) => {
    res.json({ feedbacks: store.feedbacks ?? [] });
  });

  const handleFeedbackSubmit = (req: express.Request, res: express.Response) => {
    const { name, role, rating, experience, useful, message } = req.body as Partial<FeedbackRecord>;
    if (!name?.trim() || !role || !rating || !experience || !message?.trim()) {
      return res.status(400).json({
        error: 'Vui lòng điền đầy đủ tên, đối tượng, đánh giá trải nghiệm và ý kiến đóng góp.',
      });
    }

    const record: FeedbackRecord = {
      id: `fb-${Date.now()}`,
      name: name.trim(),
      role,
      rating: String(rating),
      experience,
      useful: useful ?? '',
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    if (!Array.isArray(store.feedbacks)) {
      store.feedbacks = [];
    }
    store.feedbacks.unshift(record);
    saveStore(store);

    if (req.path === '/gui-feedback' && !req.headers.accept?.includes('application/json')) {
      return res.redirect('/#gui-feedback?sent=1');
    }
    return res.status(201).json({ feedback: record, totalFeedbacks: store.feedbacks.length });
  };

  app.post('/api/feedback', handleFeedbackSubmit);
  app.post('/gui-feedback', handleFeedbackSubmit);

  // Serve browser favicon directly
  app.get('/favicon.ico', (_req, res) => {
    const logoPath = path.resolve(process.cwd(), 'public/assets/aistudio/download_9fce78f0.webp');
    if (fs.existsSync(logoPath)) {
      res.type('image/webp');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      return res.sendFile(logoPath);
    }
    return res.status(404).end();
  });

  // --- Vite Dev Middleware / Production Static Serving ---
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Thư viện mở NTT server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
