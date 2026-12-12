export type ResourceCategory = 'di-tich' | 'danh-nhan' | 'van-hoa';

export interface Hotspot3D {
  name: string;
  desc: string;
  cam: {
    pos: [number, number, number];
    target: [number, number, number];
  };
}

export interface Book3DTextures {
  front: string;
  spine: string;
  back: string;
  foreEdge: string;
  isbn?: string;
  editionNote?: string;
}

export interface HeritageItem {
  id: string;
  shortName: string;
  name: string;
  category: ResourceCategory;
  categoryLabel: string;
  adminAfterMerge: string;
  coords: [number, number];
  bookTitle: string;
  author: string;
  publisher: string;
  libCode: string;
  shelfLocation: string;
  availableCopies: number;
  totalCopies: number;
  coverTone: string;
  shortDesc: string;
  chapter1Excerpt: string;
  highlights: string[];
  criticalPrompt: string;
  interdisciplinaryLens: {
    history: string;
    econLaw: string;
    contemporary: string;
  };
  model3dBadge: string;
  model3dTitle: string;
  hotspots: Hotspot3D[];
  book3d?: Book3DTextures;
}

export const HERITAGE_ITEMS: HeritageItem[] = [
  {
    id: 'dangvanhoa',
    shortName: 'Danh nhân Đặng Văn Hòa',
    name: 'Làng Thanh Lương & Nhà thờ Danh thần Đặng Văn Hòa',
    category: 'danh-nhan',
    categoryLabel: 'Danh nhân · Sử học Huế',
    adminAfterMerge: 'Phường Hóa Châu, Thành phố Huế (làng Thanh Lương, vùng hạ lưu sông Bồ)',
    coords: [16.5194, 107.5653],
    bookTitle: 'Lễ Trai Đặng Văn Hòa – Cuộc đời và sự nghiệp',
    author: 'Nhiều tác giả (Viện Sử học · Sở VH&TT TP Huế)',
    publisher: 'NXB Đại học Huế · ISBN 978-632-627-356-4',
    libCode: 'NTT-HUE-DN09',
    shelfLocation: 'Kệ Danh nhân Lịch sử · Tầng 1 · Ngăn B1',
    availableCopies: 3,
    totalCopies: 4,
    coverTone: '#7a542f',
    shortDesc:
      'Ấn phẩm bìa cứng nghiên cứu cuộc đời, hành trạng và tư tưởng trị quốc an dân của Lễ Trai Đặng Văn Hòa — vị đại thần thanh liêm trải bốn triều Nguyễn.',
    chapter1Excerpt:
      'Chương 1 — Từ sĩ tử làng Thanh Lương đến vị đại thần trải bốn triều Nguyễn (trích đoạn đọc thử):\n\nĐặng Văn Hòa (1791–1856), hiệu Lễ Trai, quê ở làng Thanh Lương, phủ Thừa Thiên (nay thuộc Thành phố Huế). Năm Quý Dậu (1813), ông đỗ Hương tiến dưới triều Gia Long và lần lượt đảm nhiệm nhiều trọng trách trải dài suốt bốn triều Gia Long, Minh Mạng, Thiệu Trị, Tự Đức — từ Tổng đốc Định Yên, Tổng đốc Hà Ninh đến Thượng thư các bộ Lễ, Binh, Hình, Công, Lại và hàm Hiệp biện Đại học sĩ.\n\nĐiểm sáng nổi bật trong sự nghiệp của Lễ Trai Đặng Văn Hòa không chỉ ở tài năng văn võ kiêm toàn mà còn ở đức tính thanh liêm, coi trọng thủy lợi nông nghiệp, cứu tế dân nghèo và giữ gìn kỷ cương phép nước. Hãy xoay phiên bản sách 3D để quan sát trọn vẹn bìa trước, gáy sách, bìa sau chữ Hán-Nôm triều Nguyễn và mượn bản in đầy đủ mã NTT-HUE-DN09 tại thư viện trường.',
    highlights: [
      'Công trình hợp tác khoa học giữa Viện Sử học, Sở Văn hóa & Thể thao TP Huế và Hội đồng Đặng tộc làng Thanh Lương.',
      'Trang bìa sau phục dựng nguyên bản châu phê, ấn triện chữ Hán-Nôm ghi nhận công trạng quan trường triều Nguyễn.',
      'Số hóa mô hình 3D trực tiếp từ ấn bản bìa cứng thực tế tại Thư viện THPT Nguyễn Trường Tộ.',
    ],
    criticalPrompt:
      'Phẩm chất thanh liêm, trọng dân và tinh thần trách nhiệm công vụ của danh thần Đặng Văn Hòa gợi ra bài học gì cho văn hóa công vụ và đạo đức công dân trẻ hiện nay?',
    interdisciplinaryLens: {
      history: 'Vai trò của đội ngũ trí thức – quan lại xứ Huế trong bộ máy hành chính triều Nguyễn nửa đầu thế kỷ XIX.',
      econLaw: 'Kinh nghiệm trị thủy, đắp đê điều, miễn giảm tô thuế cứu đói và giữ nghiêm kỷ luật hành chính công.',
      contemporary: 'Bảo tồn di tích nhà thờ họ Đặng làng Thanh Lương gắn với giáo dục truyền thống hiếu học xứ Huế.',
    },
    model3dBadge: 'SÁCH BÌA CỨNG 3D · ẤN BẢN THỰC TẾ',
    model3dTitle: 'Lễ Trai Đặng Văn Hòa – Cuộc đời và sự nghiệp',
    book3d: {
      front: '/assets/books/dang-van-hoa-front.jpg',
      spine: '/assets/books/dang-van-hoa-spine.jpg',
      back: '/assets/books/dang-van-hoa-back.jpg',
      foreEdge: '/assets/books/dang-van-hoa-edge.jpg',
      isbn: '978-632-627-356-4',
      editionNote: 'Ấn bản bìa cứng · Sách không bán · Kèm dải ruy-băng đỏ',
    },
    hotspots: [
      {
        name: 'Bìa trước — Chân dung & Ấn triện Hán-Nôm',
        desc: 'Chân dung danh nhân Đặng Văn Hòa cùng biểu trưng Viện Sử học, Sở VH&TT TP Huế và Họ Đặng làng Thanh Lương.',
        cam: { pos: [0, 0, 3.65], target: [0, 0, 0] },
      },
      {
        name: 'Gáy sách — NXB Đại học Huế',
        desc: 'Gáy sách cứng in rõ tên sách và biểu trưng Nhà xuất bản Đại học Huế.',
        cam: { pos: [-3.15, 0, 0.02], target: [-0.35, 0, 0] },
      },
      {
        name: 'Bìa sau — Châu phê cổ & Mã ISBN',
        desc: 'Tư liệu chữ Hán-Nôm triều Nguyễn cùng mã ISBN 978-632-627-356-4 (Sách không bán).',
        cam: { pos: [0, 0, -3.65], target: [0, 0, 0] },
      },
    ],
  },
];

export const CRITICAL_STEPS = [
  {
    number: '01',
    title: 'Chắt lọc tinh hoa',
    theoryTag: 'Phygital Discovery · Giải mã văn bản',
    description:
      'Xác định thông điệp cốt lõi, giá trị văn hóa – lịch sử và bối cảnh ra đời của tài liệu. Ai là người viết? Họ tiếp cận vấn đề từ góc độ nào và thông tin nào cần kiểm chứng?',
    guidingPrompt: '“Từ trang sách Lễ Trai Đặng Văn Hòa, điều gì làm nên chuẩn mực thanh liêm của một vị đại thần gốc Huế dưới triều Nguyễn?”',
  },
  {
    number: '02',
    title: 'Lăng kính đa chiều',
    theoryTag: 'Critical Pedagogy & Bloom · Tư duy liên môn',
    description:
      'Đặt sự kiện, nhân vật hay di sản vào bối cảnh liên môn (Giáo dục Kinh tế & Pháp luật, Lịch sử, Địa lý, Đời sống đương đại) để đối chiếu điểm tương đồng, khác biệt và hạn chế cấu trúc.',
    guidingPrompt: '“Dưới góc độ quản trị công và pháp luật, tư tưởng trị thủy và cứu dân của Đặng Văn Hòa có thể đối chiếu với bài học quản lý địa phương hiện đại thế nào?”',
  },
  {
    number: '03',
    title: 'Kết nối thực tiễn',
    theoryTag: 'Critical Pedagogy of Place · Kiến tạo quan điểm',
    description:
      'Hình thành lập luận độc lập có căn cứ và chuyển hóa nhận thức thành hành động hoặc sản phẩm số (Mindmap, Podcast "Chuyện Cố đô") nhằm bảo tồn, làm mới di sản Huế.',
    guidingPrompt: '“Nếu giới thiệu nhân vật Đặng Văn Hòa làng Thanh Lương cho bạn bè cùng trang lứa, bạn sẽ kể câu chuyện nào trước tiên?”',
  },
];

export const RUBRIC_CRITERIA = [
  {
    code: '01',
    name: 'Tính Logic',
    weight: 'Xác lập luận điểm & dẫn chứng',
    description:
      'Xác định đúng vấn đề trọng tâm của tài liệu gốc; chọn lọc thông tin chính xác và thiết lập mối liên hệ nhân – quả mạch lạc giữa sự kiện, luận điểm và dẫn chứng sách.',
  },
  {
    code: '02',
    name: 'Tính Đa Chiều',
    weight: 'Vận dụng liên môn (Kinh tế · Pháp luật · Lịch sử)',
    description:
      'Không nhìn di sản một chiều; biết đặt vấn đề trong bối cảnh lịch sử cụ thể đồng thời đối chiếu với quy định pháp luật, bài toán kinh tế và đời sống xã hội đương đại.',
  },
  {
    code: '03',
    name: 'Tính Giải Pháp',
    weight: 'Kiến nghị & lan tỏa thực tiễn',
    description:
      'Đề xuất được nhận xét độc lập, kiến nghị hoặc giải pháp khả thi phù hợp với vai trò học sinh THPT nhằm góp phần bảo tồn và làm mới giá trị văn hóa Huế.',
  },
];
