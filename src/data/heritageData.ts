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

export interface BookSliceSection {
  number: string;
  title: string;
  body: string;
}

export interface CriticalStepOverride {
  number: string;
  title: string;
  subtitle: string;
  bullets: string[];
  productLabel: string;
  worksheetTitle: string;
  prompts: [string, string, string];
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
  subtitle?: string;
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
  sliceSections?: BookSliceSection[];
  reflectionQuestions?: string[];
  practicalJourneyNote?: string;
  criticalPrompt: string;
  interdisciplinaryLens: {
    history: string;
    econLaw: string;
    contemporary: string;
  };
  criticalStepOverrides?: CriticalStepOverride[];
  model3dBadge: string;
  model3dTitle: string;
  hotspots: Hotspot3D[];
  book3d?: Book3DTextures;
}

export const HERITAGE_ITEMS: HeritageItem[] = [
  {
    id: 'loicachaungoc',
    shortName: 'Lời ca châu ngọc',
    name: 'Không gian Ca Huế sông Hương & Bảo tàng Lịch sử TP Huế',
    category: 'van-hoa',
    categoryLabel: 'Văn hóa · Ca Huế',
    adminAfterMerge: 'Phường Thuận Hóa, Thành phố Huế (Bờ Nam sông Hương · Bảo tàng Lịch sử TP Huế)',
    coords: [16.4698, 107.5888],
    bookTitle: 'Lời ca châu ngọc – 102 bài bản lời ca Huế',
    subtitle: 'Mở trang sách – Lắng nghe tinh hoa di sản',
    author: 'Bảo tàng Lịch sử thành phố Huế & Nhà thơ Võ Quê sưu tầm, biên soạn',
    publisher: 'Tuyển tập tư liệu Di sản Ca Huế · Bài tựa TS. Trần Văn Dũng',
    libCode: 'NTT-HUE-VH02',
    shelfLocation: 'Kệ Văn hóa & Ca Huế · Tầng 1 · Ngăn A2',
    availableCopies: 4,
    totalCopies: 5,
    coverTone: '#532548',
    shortDesc:
      'Tuyển chọn 102 bài bản lời ca Huế tiêu biểu từ cung đình đến dân gian, giới thiệu dấu ấn soạn giả, làn điệu và tâm thức văn hóa vùng đất Cố đô.',
    chapter1Excerpt:
      'Lời ca châu ngọc — Mở trang sách, lắng nghe tinh hoa di sản:\n\nNếu muốn khám phá Ca Huế không chỉ qua tiếng đàn, lời ca ngân vang trên sông Hương mà còn qua những tác phẩm, soạn giả và giá trị văn hóa được kết tinh qua nhiều thế hệ, Lời ca châu ngọc do Bảo tàng Lịch sử thành phố Huế và nhà thơ Võ Quê sưu tầm, biên soạn sẽ mở ra một hành trình tìm hiểu đầy thú vị.\n\nVới 102 bài bản lời ca Huế tiêu biểu, cuốn sách đưa người đọc bước vào thế giới nghệ thuật phong phú của vùng đất Cố đô. Từ những lời ca mang âm hưởng cung đình đến nét mượt mà của dân ca, từ cảnh sắc sông Hương, núi Ngự đến những tâm tình về tình thân, tri âm và quê hương, mỗi tác phẩm đều góp phần lưu giữ một phần ký ức văn hóa Huế.\n\nKhông chỉ dừng lại ở việc tuyển chọn lời ca, nội dung sách còn giới thiệu những soạn giả, văn nhân, thi sĩ và nghệ sĩ tiêu biểu, giúp người đọc nhận diện dấu ấn sáng tạo của từng tác giả. Qua từng bài bản, Ca Huế hiện lên như sự giao hòa giữa ngôn từ, âm nhạc và tâm hồn con người, mang vẻ đẹp vừa trang nhã, sâu lắng, vừa gần gũi với đời sống.',
    highlights: [
      '102 bài bản lời ca Huế tiêu biểu kết nối âm hưởng thính phòng cung đình và dân gian xứ Huế.',
      'Giới thiệu các soạn giả danh tiếng: Mai Am (Nguyễn Phúc Trinh Thận), Nguyễn Phúc Ưng Thiều, Tôn Thất Mỹ, Ưng Bình Thúc Giạ Thị, Tôn Thất Viễn Bào, Tôn Nữ Lệ Hoa.',
      'Lưu giữ hệ thống làn điệu đặc sắc: Đăng đàn cung, Thập thủ liên hoàn, Nam bình, Nam ai, Tứ đại cảnh, Phú lục, Hành vân, Lý giao duyên, Hò mái nhì…',
    ],
    sliceSections: [
      {
        number: '01',
        title: 'Ý nghĩa nhan đề và giá trị khởi nguồn',
        body: 'Nhan đề Lời ca châu ngọc gợi lên hình ảnh những viên ngọc quý được chắt lọc từ tâm hồn, trí tuệ và tài hoa của người xứ Huế. Mỗi bài ca là một giá trị nghệ thuật được nâng niu, lưu giữ và trao truyền qua thời gian. Phần mở đầu với bài viết “Lời ca châu ngọc ngân vang mãi với thời gian” của Tiến sĩ Trần Văn Dũng khẳng định giá trị lịch sử, nghệ thuật và sức sống bền bỉ của Ca Huế.',
      },
      {
        number: '02',
        title: 'Bức tranh thiên nhiên, con người và tâm thức Huế',
        body: 'Qua những lời ca được tuyển chọn, cảnh sắc Cố đô hiện lên đầy thi vị với dòng sông Hương, núi Ngự Bình, chùa Thiên Mụ, Kinh thành Huế, thôn Vỹ Dạ và những miền quê thanh bình. Bên cạnh vẻ đẹp thiên nhiên là những cung bậc tình cảm sâu sắc: nỗi hoài cổ, tình tri âm tri kỷ, tình yêu quê hương đất nước, đạo hiếu với cha mẹ, nghĩa thầy trò và lòng hướng thiện.',
      },
      {
        number: '03',
        title: 'Hệ thống làn điệu – Những cung bậc của Ca Huế',
        body: 'Cuốn sách lưu giữ hệ thống làn điệu phong phú của Ca Huế thính phòng và dân gian như: Đăng đàn cung, Thập thủ liên hoàn, Nam bình, Nam ai, Tứ đại cảnh, Phú lục, Cổ bản, Hành vân, Tương tư khúc, Kim tiền, Châu văn, Phẩm tiết, Lý giao duyên, Lý năm canh, Lý mười thương, Hò mái nhì… Mỗi làn điệu mang một sắc thái riêng, góp phần tạo nên vẻ đẹp đa dạng trong biểu đạt cảm xúc và nghệ thuật của Ca Huế.',
      },
      {
        number: '04',
        title: 'Những soạn giả – Dấu ấn sáng tạo trong lời ca',
        body: 'Tập sách giới thiệu nhiều soạn giả tiêu biểu thuộc hoàng tộc triều Nguyễn cùng các văn nhân, thi sĩ và nghệ sĩ danh tiếng. Nổi bật là Công chúa Nguyễn Phúc Trinh Thận (Mai Am – Diệu Liên) với Thập thủ liên hoàn, Gối loan trằn trọc; Nguyễn Phúc Ưng Thiều với Đăng đàn cung I, II; Tôn Thất Mỹ (Tam Xuyên) với Tiếng Hương Bình; Nguyễn Phúc Ưng Bình (Thúc Giạ Thị) với nhiều tác phẩm tự sự, tri âm và trữ tình; Tôn Thất Viễn Bào (Thùy Bảo) cùng Tôn Nữ Lệ Hoa với những lời ca giàu cảm xúc và giá trị văn hóa.',
      },
      {
        number: '05',
        title: 'Chân dung nghệ thuật và giá trị bảo tồn',
        body: 'Phần phụ lục giới thiệu những bài viết nghiên cứu, hồi ức và bình luận về cuộc đời, nhân cách, dấu ấn sáng tạo của các soạn giả như Mai Am, Ưng Bình Thúc Giạ Thị, Nguyễn Phúc Bửu Bác, Vu Hương, Bửu Lộc, Tôn Thất Viễn Bào và Tôn Nữ Lệ Hoa. Qua đó, cuốn sách không chỉ lưu giữ lời ca mà còn góp phần bảo tồn tư liệu, khơi dậy sự trân trọng đối với những người đã dành tâm huyết gìn giữ di sản Ca Huế.',
      },
    ],
    reflectionQuestions: [
      'Vì sao lời ca Huế được ví như những viên ngọc quý kết tinh từ tâm hồn và tài hoa của người xứ Huế?',
      'Những hình ảnh thiên nhiên và cung bậc tình cảm nào tạo nên bức tranh văn hóa Cố đô trong lời ca?',
      'Điều gì làm nên sự phong phú của hệ thống làn điệu Ca Huế?',
      'Nếu được lựa chọn một soạn giả hoặc bài ca để tìm hiểu sâu hơn, bạn muốn khám phá ai, tác phẩm nào và vì sao?',
    ],
    practicalJourneyNote:
      'Những giá trị của Ca Huế không chỉ nằm trong lời ca được ghi lại trên trang giấy mà còn hiện diện qua tiếng đàn, giọng hát và tâm hồn người thực hành di sản. Hãy tìm đọc, lắng nghe và đối chiếu những điều được ghi lại trong sách với đời sống Ca Huế hôm nay.',
    criticalPrompt:
      'Làm thế nào để di sản 102 bài bản lời ca Huế trong “Lời ca châu ngọc” không chỉ nằm yên trên trang sách mà thực sự chạm tới nhịp sống và cách cảm thụ của thế hệ trẻ hôm nay?',
    interdisciplinaryLens: {
      history:
        'Sự giao thoa giữa văn hóa bác học cung đình Nguyễn (Mai Am, Ưng Bình Thúc Giạ Thị…) với dòng dân ca, hò, lý bình dị vùng đất Thuận Hóa – Phú Xuân.',
      econLaw:
        'Bảo hộ di sản văn hóa phi vật thể quốc gia Ca Huế gắn với phát triển du lịch văn hóa có trách nhiệm trên sông Hương, tôn trọng bản quyền soạn giả và nghệ nhân.',
      contemporary:
        'Chuyển hóa lời ca, làn điệu thành sản phẩm sáng tạo học đường như Sơ đồ tư duy đa sắc, Podcast giới thiệu tác phẩm hoặc trích đoạn diễn xướng ngắn.',
    },
    criticalStepOverrides: [
      {
        number: '01',
        title: 'Chắt lọc tinh hoa',
        subtitle: 'Điều gì đáng lưu giữ?',
        bullets: [
          'Lựa chọn những lời ca, tác phẩm và thông tin về soạn giả có giá trị nổi bật.',
          'Xác định nội dung trọng tâm về chủ đề, tình cảm, làn điệu và giá trị văn hóa.',
          'Ghi lại dữ kiện, tên tác phẩm, tác giả và dẫn chứng từ trang sách.',
        ],
        productLabel: 'Phiếu chắt lọc lời ca – 3 điều đáng nhớ từ trang sách',
        worksheetTitle: 'Chắt lọc tinh hoa – Những điều tôi khám phá',
        prompts: [
          'Bài ca hoặc soạn giả tôi ấn tượng nhất:',
          'Điều tôi học được từ trang sách:',
          'Dữ kiện, tên tác phẩm hoặc làn điệu tôi muốn lưu lại:',
        ],
      },
      {
        number: '02',
        title: 'Lăng kính đa chiều',
        subtitle: 'Lời ca được nhìn nhận như thế nào?',
        bullets: [
          'Đặt câu hỏi về hình ảnh, ngôn từ, chủ đề và sắc thái của tác phẩm.',
          'Xem xét mối quan hệ giữa lời ca với tâm hồn, nếp sống và văn hóa Huế.',
          'Phân biệt thông tin được trình bày trong sách với suy nghĩ, nhận định của bản thân.',
        ],
        productLabel: 'Phiếu phân tích – Một lời ca, nhiều góc nhìn',
        worksheetTitle: 'Lăng kính đa chiều – Những điều tôi suy ngẫm',
        prompts: [
          'Điều gì trong lời ca khiến tôi tò mò hoặc muốn tìm hiểu thêm?',
          'Tác phẩm phản ánh những giá trị nào của con người và văn hóa Huế?',
          'Tôi có thể nhìn nhận ý nghĩa của lời ca từ những góc độ nào khác?',
        ],
      },
      {
        number: '03',
        title: 'Kết nối thực tiễn',
        subtitle: 'Điều gì còn ý nghĩa trong hôm nay?',
        bullets: [
          'Liên hệ những giá trị trong lời ca với đời sống và tình cảm của người trẻ.',
          'Nhận diện những yếu tố cần gìn giữ trong lời ca, làn điệu và tư liệu Ca Huế.',
          'Hình thành suy nghĩ, đề xuất hoặc hành động phù hợp để giới thiệu di sản đến cộng đồng.',
        ],
        productLabel: 'Phiếu kết nối – Từ hiểu biết về lời ca đến nhận thức và hành động',
        worksheetTitle: 'Kết nối thực tiễn – Những điều tôi nhận ra',
        prompts: [
          'Nội dung trong sách giúp tôi hiểu thêm điều gì về Ca Huế?',
          'Giá trị nghệ thuật và văn hóa nào cần được gìn giữ, lan tỏa?',
          'Tôi có thể làm gì để giới thiệu lời Ca Huế đến những người cùng lứa tuổi?',
        ],
      },
    ],
    model3dBadge: 'SÁCH ĐỊA CHÍ CA HUẾ · 3D TƯƠNG TÁC',
    model3dTitle: 'Lời ca châu ngọc – 102 bài bản lời ca Huế',
    hotspots: [
      {
        name: 'Bìa trước — 102 bài bản lời ca Huế',
        desc: 'Ấn phẩm tuyển chọn của Bảo tàng Lịch sử TP Huế và nhà thơ Võ Quê.',
        cam: { pos: [0, 0, 3.65], target: [0, 0, 0] },
      },
      {
        name: 'Gáy sách — Mã kho NTT-HUE-VH02',
        desc: 'Đặt tại Kệ Văn hóa & Ca Huế · Tầng 1 · Ngăn A2, Thư viện THPT Nguyễn Trường Tộ.',
        cam: { pos: [-3.15, 0, 0.02], target: [-0.35, 0, 0] },
      },
      {
        name: 'Bìa sau — Tóm tắt & Mã lưu chiểu',
        desc: 'Giới thiệu giá trị bảo tồn di sản lời ca Ca Huế thính phòng và dân gian.',
        cam: { pos: [0, 0, -3.65], target: [0, 0, 0] },
      },
    ],
  },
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
    theoryTag: 'Điều gì đáng lưu giữ?',
    description:
      'Lựa chọn những lời ca, tác phẩm, thông tin tác giả hoặc dữ kiện có giá trị nổi bật; xác định nội dung trọng tâm về chủ đề, tình cảm, làn điệu và giá trị văn hóa từ trang sách.',
    guidingPrompt: 'Sản phẩm nhỏ: Phiếu chắt lọc — 3 điều đáng nhớ từ trang sách.',
  },
  {
    number: '02',
    title: 'Lăng kính đa chiều',
    theoryTag: 'Nội dung được nhìn nhận như thế nào?',
    description:
      'Đặt câu hỏi về hình ảnh, ngôn từ, sắc thái và bối cảnh lịch sử – kinh tế – pháp luật; phân biệt thông tin trình bày trong sách với suy nghĩ, nhận định của bản thân.',
    guidingPrompt: 'Sản phẩm nhỏ: Phiếu phân tích — Một trang sách, nhiều góc nhìn.',
  },
  {
    number: '03',
    title: 'Kết nối thực tiễn',
    theoryTag: 'Điều gì còn ý nghĩa trong hôm nay?',
    description:
      'Liên hệ giá trị văn hóa Huế với đời sống của người trẻ, nhận diện yếu tố cần gìn giữ và hình thành đề xuất, sản phẩm sáng tạo lan tỏa đến cộng đồng học sinh.',
    guidingPrompt: 'Sản phẩm nhỏ: Phiếu kết nối — Từ hiểu biết đến nhận thức và hành động.',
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
