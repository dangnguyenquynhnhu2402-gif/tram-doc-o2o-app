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
  boardColor?: string;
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
  prompts: string[];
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
  sliceHeading?: string;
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
  worksheetSubtitle?: string;
  worksheetFooter?: string;
  model3dBadge: string;
  model3dTitle: string;
  hotspots: Hotspot3D[];
  book3d?: Book3DTextures;
}

export const HERITAGE_ITEMS: HeritageItem[] = [
  {
    id: 'huedepnhutranh',
    shortName: 'Huế đẹp như tranh',
    name: 'Đôi bờ sông Hương · Cầu Trường Tiền · Chợ Đông Ba',
    category: 'van-hoa',
    categoryLabel: 'Di sản · Ký ức Huế xưa',
    adminAfterMerge: 'Phường Vỹ Dạ, Thành phố Huế (Sông Hương · Cồn Hến · Cầu Trường Tiền & Chợ Đông Ba)',
    coords: [16.4691, 107.5902],
    bookTitle: 'Huế Đẹp Như Tranh – Hué Pittoresque',
    subtitle: 'Mở trang sách – Chạm miền ký ức',
    author: 'Nhiều học giả (tiêu biểu Léopold Cadière) · Bulletin des Amis du Vieux Hué',
    publisher: 'Tuyển dịch Tập san Những người bạn Cố đô Huế (1914–1944) · Nhã Nam',
    libCode: 'NTT-HUE-VH05',
    shelfLocation: 'Kệ Tư liệu Huế xưa · Tầng 1 · Ngăn A3',
    availableCopies: 5,
    totalCopies: 6,
    coverTone: '#8C6E3B',
    shortDesc:
      'Tuyển dịch từ tập san Bulletin des Amis du Vieux Hué (1914–1944), phác họa diện mạo kinh đô Huế đầu thế kỷ XX qua sông Hương, cầu Trường Tiền, Kinh thành, chợ Đông Ba, lăng tẩm và vùng phụ cận.',
    chapter1Excerpt:
      'Huế Đẹp Như Tranh – Hué Pittoresque (Mở trang sách – Chạm miền ký ức):\n\nNếu muốn ngắm nhìn Huế qua lăng kính của hơn một thế kỷ trước, Huế Đẹp Như Tranh – Hué Pittoresque sẽ mở ra một hành trình khám phá đầy thú vị. Được tuyển dịch từ những bài viết trong tập san Bulletin des Amis du Vieux Hué (1914–1944), với sự góp mặt của nhiều học giả, tiêu biểu là Léopold Cadière, cuốn sách lưu giữ những ghi chép và khảo cứu quý giá về diện mạo kinh đô Huế đầu thế kỷ XX.\n\nKhông đơn thuần là những trang tư liệu về một vùng đất, cuốn sách đưa người đọc bước vào không gian Huế xưa qua từng dòng sông, con phố, công trình kiến trúc và cảnh sắc vùng phụ cận. Từ vẻ trầm mặc của kinh thành đến nhịp sống nơi phố thị, từ những dấu ấn cung đình đến nét thanh bình của cảnh quan thiên nhiên, tất cả cùng góp phần phác họa một Cố đô vừa giàu chiều sâu lịch sử, vừa mang vẻ đẹp riêng khó phai.',
    highlights: [
      'Tuyển dịch từ tập san học thuật Bulletin des Amis du Vieux Hué (1914–1944) với các khảo cứu của Léopold Cadière và Hội Đô thành Hiếu cổ.',
      'Lưu giữ 5 lát cắt không gian Huế đầu thế kỷ XX: sông Hương – cầu Trường Tiền, Kinh thành, phố phường – chợ Đông Ba, lăng tẩm – chùa chiền và vùng phụ cận.',
      'Kết nối trực tiếp với Bản đồ Dấu ấn Huế xưa (Mạch Huế Map) và Phiếu đọc phản biện 3 bước tại Thư viện mở NTT.',
    ],
    sliceHeading: 'Những lát cắt về Huế xưa',
    sliceSections: [
      {
        number: '01',
        title: 'Đôi bờ sông Hương và cầu Trường Tiền',
        body: 'Sông Hương cùng cầu Trường Tiền hiện lên như những dấu ấn gắn liền với diện mạo và nhịp sống của Huế. Những ghi chép về dòng sông, cây cầu, bến nước mở ra góc nhìn về cảnh quan và đời sống đô thị bên dòng Hương Giang.',
      },
      {
        number: '02',
        title: 'Kinh thành và Hoàng cung Huế',
        body: 'Những công trình cung đình, thành lũy, cửa thành và không gian kiến trúc hoàng gia góp phần tái hiện dấu ấn của kinh đô xưa, đồng thời gợi mở về nghệ thuật kiến trúc, quy hoạch và lịch sử triều Nguyễn.',
      },
      {
        number: '03',
        title: 'Phố phường và chợ Đông Ba',
        body: 'Qua những trang tư liệu về phố phường và chợ Đông Ba, người đọc có thể khám phá một Huế không chỉ mang dáng vẻ cung đình mà còn hiện diện trong nhịp sống thường nhật, hoạt động giao thương và sinh hoạt của cư dân.',
      },
      {
        number: '04',
        title: 'Lăng tẩm và chùa chiền',
        body: 'Những công trình lăng tẩm, chùa chiền mang đến góc nhìn về kiến trúc, tín ngưỡng, nghệ thuật và những giá trị văn hóa gắn bó với đời sống tinh thần của người dân xứ Huế.',
      },
      {
        number: '05',
        title: 'Cảnh sắc vùng phụ cận',
        body: 'Ngự Bình, Cồn Hến, Thuận An cùng những vùng cảnh quan lân cận góp phần mở rộng bức tranh Huế xưa, nơi vẻ đẹp thiên nhiên hòa quyện với không gian văn hóa và lịch sử.',
      },
    ],
    reflectionQuestions: [
      'Huế xưa được tái hiện qua những phương diện nào và điều gì tạo nên nét đặc trưng của vùng đất này?',
      'Những tư liệu trong sách giúp chúng ta hiểu thêm điều gì về sự thay đổi của Huế qua thời gian?',
      'Nếu có cơ hội khám phá một địa danh được nhắc đến trong sách, bạn muốn đến đâu và vì sao?',
    ],
    practicalJourneyNote:
      'Những tư liệu quý về Huế không chỉ nằm lại trên trang giấy. Hãy tìm đọc, khám phá và đối chiếu với những gì bạn đang nhìn thấy hôm nay. Hành trình khám phá Huế bắt đầu từ một trang sách, nhưng có thể tiếp tục ở chính những địa danh quanh ta. Đọc thêm – Khám phá sách – Quét mã QR để tìm nguồn tài liệu hoặc hướng dẫn tìm sách tại thư viện.',
    criticalPrompt:
      'Với Huế Đẹp Như Tranh – Hué Pittoresque, mỗi trang sách không chỉ gợi mở những hiểu biết về Huế xưa mà còn là cơ hội để học sinh đối chiếu tư liệu, suy ngẫm về giá trị văn hóa và kết nối những điều được đọc với thực tiễn đời sống hôm nay.',
    interdisciplinaryLens: {
      history:
        'Bức tranh đô thị – cung đình – dân gian Huế đầu thế kỷ XX được ghi chép trong tập san Đô thành Hiếu cổ (B.A.V.H, 1914–1944).',
      econLaw:
        'Quy hoạch phố thị đầu cầu Trường Tiền, giao thương chợ Đông Ba xưa và bài toán bảo tồn di sản đô thị bên sông Hương hiện nay.',
      contemporary:
        'Đối chiếu hình ảnh Huế xưa với Thành phố Huế hôm nay qua Bản đồ Dấu ấn Huế xưa (Mạch Huế Map) và thẻ QR tại thư viện trường.',
    },
    worksheetSubtitle: 'Hãy đọc, suy ngẫm và ghi lại những khám phá của bạn.',
    worksheetFooter:
      'Đọc bằng sự tò mò – Suy nghĩ bằng góc nhìn riêng – Kết nối bằng hiểu biết. Mỗi ghi chú là một bước tiến từ tiếp nhận thông tin đến chủ động khám phá, đánh giá và hiểu sâu hơn về văn hóa địa phương.',
    criticalStepOverrides: [
      {
        number: '01',
        title: 'Chắt lọc tinh hoa',
        subtitle: 'Điều gì đáng lưu giữ?',
        bullets: [
          'Lựa chọn thông tin, chi tiết, hình ảnh hoặc tư liệu có giá trị nổi bật.',
          'Xác định nội dung trọng tâm và những điều bản thân chưa biết.',
          'Ghi lại trích dẫn, dữ kiện và nguồn trang sách.',
        ],
        productLabel: 'Sản phẩm nhỏ: Phiếu chắt lọc tư liệu – 3 điều đáng nhớ từ trang sách.',
        worksheetTitle: 'Chắt lọc tinh hoa – Những điều tôi khám phá',
        prompts: [
          'Chi tiết, tư liệu hoặc nội dung tôi ấn tượng nhất:',
          'Điều tôi học được từ trang sách:',
          'Dữ kiện hoặc trích dẫn tôi muốn lưu lại:',
        ],
      },
      {
        number: '02',
        title: 'Lăng kính đa chiều',
        subtitle: 'Thông tin được nhìn nhận như thế nào?',
        bullets: [
          'Đặt câu hỏi về nội dung, cách diễn đạt, góc nhìn và tính xác thực của tư liệu.',
          'Đối chiếu với nguồn thông tin khác khi có thể.',
          'Phân biệt dữ kiện, nhận định và suy luận của người đọc.',
        ],
        productLabel: 'Sản phẩm nhỏ: Phiếu đối chiếu – Một vấn đề, nhiều góc nhìn.',
        worksheetTitle: 'Lăng kính đa chiều – Những điều tôi suy ngẫm',
        prompts: [
          'Điều gì khiến tôi tò mò hoặc muốn tìm hiểu thêm?',
          'Tôi có thể đối chiếu nội dung này với nguồn nào khác?',
          'Có những góc nhìn nào khác về vấn đề này?',
        ],
      },
      {
        number: '03',
        title: 'Kết nối thực tiễn',
        subtitle: 'Điều gì còn ý nghĩa trong hôm nay?',
        bullets: [
          'Liên hệ nội dung sách với cảnh quan, di tích, đời sống và văn hóa Huế hiện nay.',
          'Nhận diện những giá trị cần gìn giữ, những thay đổi cần tìm hiểu.',
          'Hình thành suy nghĩ, đề xuất hoặc hành động phù hợp.',
        ],
        productLabel: 'Sản phẩm nhỏ: Phiếu kết nối – Từ tư liệu đến suy nghĩ và hành động.',
        worksheetTitle: 'Kết nối thực tiễn – Những điều tôi nhận ra',
        prompts: [
          'Nội dung trong sách liên hệ với Huế hôm nay như thế nào?',
          'Giá trị văn hóa nào cần được gìn giữ và lan tỏa?',
          'Tôi có thể làm gì để góp phần lan tỏa những giá trị ấy?',
        ],
      },
    ],
    model3dBadge: 'SÁCH TƯ LIỆU B.A.V.H · 3D TƯƠNG TÁC',
    model3dTitle: 'Huế Đẹp Như Tranh – Hué Pittoresque',
    book3d: {
      front: '/assets/books/hue-dep-nhu-tranh-front.jpg',
      spine: '/assets/books/hue-dep-nhu-tranh-spine.jpg',
      back: '/assets/books/hue-dep-nhu-tranh-back.jpg',
      foreEdge: '/assets/books/hue-dep-nhu-tranh-edge.jpg',
      boardColor: '#dfd0ab',
      editionNote: 'Tuyển dịch Tập san B.A.V.H (1914–1944) · Nhã Nam · Kèm dải ruy-băng đỏ',
    },
    hotspots: [
      {
        name: 'Bìa trước — Huế Đẹp Như Tranh (Hué Pittoresque)',
        desc: 'Ấn phẩm tuyển dịch Tập san Những người bạn Cố đô Huế số thứ 2 (Avril–Juin 1916).',
        cam: { pos: [0, 0, 3.65], target: [0, 0, 0] },
      },
      {
        name: 'Gáy sách — Mã kho NTT-HUE-VH05',
        desc: 'Đặt tại Kệ Tư liệu Huế xưa · Tầng 1 · Ngăn A3, Thư viện THPT Nguyễn Trường Tộ.',
        cam: { pos: [-3.15, 0, 0.02], target: [-0.35, 0, 0] },
      },
      {
        name: 'Bìa sau — Khảo cứu của Léopold Cadière & B.A.V.H',
        desc: 'Giới thiệu diện mạo kinh đô Huế đầu thế kỷ XX từ sông Hương đến Thuận An.',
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
    adminAfterMerge: 'Phường Hóa Châu, Thành phố Huế (làng Thanh Lương & quê hương Hiền Sĩ, vùng hạ lưu sông Bồ)',
    coords: [16.5194, 107.5653],
    bookTitle: 'Lễ Trai Đặng Văn Hòa – Cuộc đời và sự nghiệp',
    subtitle: 'Mở trang sách – Khám phá chân dung danh nhân',
    author: 'Nhiều tác giả (26 tham luận khoa học · Viện Sử học & Sở VH&TT TP Huế)',
    publisher: 'NXB Đại học Huế · ISBN 978-632-627-356-4',
    libCode: 'NTT-HUE-DN09',
    shelfLocation: 'Kệ Danh nhân Lịch sử · Tầng 1 · Ngăn B1',
    availableCopies: 3,
    totalCopies: 4,
    coverTone: '#7a542f',
    shortDesc:
      'Công trình nghiên cứu tập hợp 26 tham luận khoa học gồm 3 phần: Thân thế – Sự nghiệp; Đóng góp lịch sử, văn hóa dân tộc; Di sản, bảo tồn và phát huy về Lễ Trai Đặng Văn Hòa.',
    chapter1Excerpt:
      'Lễ Trai Đặng Văn Hòa – Cuộc đời và sự nghiệp (Mở trang sách – Khám phá chân dung danh nhân):\n\nLễ Trai Đặng Văn Hòa – Cuộc đời và sự nghiệp là công trình nghiên cứu tập hợp 26 tham luận khoa học, tái hiện tương đối toàn diện cuộc đời, sự nghiệp và những đóng góp của một nhân vật tiêu biểu dưới triều Nguyễn. Với hệ thống tư liệu và góc nhìn nghiên cứu đa dạng, cuốn sách không chỉ giúp người đọc hiểu rõ hơn về một vị đại thần mà còn mở ra nhiều khám phá về lịch sử, văn hóa và những di sản gắn liền với tên tuổi ông.\n\nTác phẩm được kết cấu thành ba phần: Thân thế, cuộc đời và sự nghiệp; Đóng góp đối với lịch sử, văn hóa dân tộc; Di sản, bảo tồn và phát huy. Mỗi phần là một lát cắt riêng, góp phần ghép nối chân dung Lễ Trai Đặng Văn Hòa (húy là Đặng Văn Thiêm) – người được biết đến với tài năng, phẩm chất thanh liêm và tinh thần trách nhiệm đối với đất nước, nhân dân.',
    highlights: [
      'Tập hợp 26 tham luận khoa học kết cấu 3 phần: Thân thế & Sự nghiệp; Đóng góp lịch sử – văn hóa; Di sản, bảo tồn & phát huy.',
      'Dẫn chứng Châu bản triều Nguyễn năm 1837 (dâng tấu xin giảm thuế ở Hà Nội bị phạt 6 tháng lương) và năm 1838 (đề xuất điều chỉnh thời gian thu thuế theo mùa vụ).',
      'Xác thực hai nhiệm kỳ Tổng đốc Hà – Ninh riêng biệt (1835–1839 và 1846–1847) cùng hệ thống tư liệu Hán Nôm, văn bia tại Hiền Sĩ, làng Thanh Lương.',
    ],
    sliceHeading: 'Những lát cắt về Lễ Trai Đặng Văn Hòa',
    sliceSections: [
      {
        number: '01',
        title: 'Đặng Văn Hòa – Chân dung nhà Nho quân tử',
        body: 'Đặng Văn Hòa, húy là Đặng Văn Thiêm, hiệu Lễ Trai, là người con của vùng đất Cố đô Huế. Cuộc đời và sự nghiệp của ông được nhìn nhận qua nhiều phương diện: thân thế, gia đình, con đường học vấn, quá trình làm quan và những đóng góp đối với xã hội. Qua các tham luận, ông hiện lên như hình mẫu người quân tử, vị quan tài đức và nổi tiếng thanh liêm gắn liền với công việc và trách nhiệm đảm nhận.',
      },
      {
        number: '02',
        title: 'Hành trình quan trường qua bốn triều Nguyễn',
        body: 'Trải qua các triều Gia Long, Minh Mạng, Thiệu Trị và Tự Đức, Đặng Văn Hòa từng đảm nhiệm nhiều chức vụ quan trọng trong bộ máy triều Nguyễn. Con đường quan lộ của ông được tái hiện qua các nguồn sử liệu, thư tịch và Châu bản triều Nguyễn — giúp hiểu rõ quá trình thăng tiến, chức trách và trách nhiệm thực tế của một vị quan đối với triều đình và nhân dân.',
      },
      {
        number: '03',
        title: 'Dấu ấn một vị quan gắn bó với việc dân',
        body: 'Ông dành sự quan tâm thiết thực cho quản lý địa phương, trị thủy, thủy lợi, sản xuất nông nghiệp và ổn định đời sống nhân dân. Tư liệu năm 1837 ghi nhận ông dâng tấu xin giảm thuế cho dân tại Hà Nội và bị phạt sáu tháng lương; năm 1838 ông tiếp tục đề xuất điều chỉnh thời gian thu thuế phù hợp với đặc điểm ruộng đất và mùa vụ.',
      },
      {
        number: '04',
        title: 'Những đóng góp vượt ra ngoài phạm vi quan trường',
        body: 'Các tham luận phần thứ hai đề cập vai trò của ông đối với cải cách, sử học, giáo dục, văn học, trị thủy và an ninh quốc phòng. Trong hai giai đoạn làm Tổng đốc Hà – Ninh (1835–1839 và 1846–1847) cũng như tại Nam Định, ông vừa quản lý địa phương vừa góp phần gìn giữ các công trình văn hóa tại Thăng Long – Hà Nội và nhiều vùng miền đất nước.',
      },
      {
        number: '05',
        title: 'Di sản – Những dấu vết còn lại với thời gian',
        body: 'Phần thứ ba tập trung vào tư liệu Hán Nôm, văn bia, gia phả, hệ thống di tích và lăng mộ liên quan đến ông cùng dòng họ Đặng. Các dấu tích tại quê hương Hiền Sĩ, làng Thanh Lương và những địa điểm gắn với sự nghiệp của ông giúp kết nối nhân vật lịch sử với không gian văn hóa địa phương để bảo tồn và phát huy cho thế hệ sau.',
      },
    ],
    reflectionQuestions: [
      'Sự kiện năm 1837 (dâng tấu xin giảm thuế cho dân Hà Nội) và năm 1838 cho thấy điều gì về bản lĩnh và tinh thần trách nhiệm của Lễ Trai Đặng Văn Hòa?',
      'Vì sao khi nghiên cứu Châu bản triều Nguyễn cần phân biệt tư liệu gốc với nhận định và xác định rõ hai nhiệm kỳ Tổng đốc Hà – Ninh (1835–1839 và 1846–1847)?',
      'Những di tích và tư liệu Hán Nôm tại Hiền Sĩ, làng Thanh Lương gợi ra cách tiếp cận nào để thế hệ trẻ hôm nay gắn kết lịch sử địa phương với đời sống học đường?',
    ],
    practicalJourneyNote:
      'Hành trình khám phá một danh nhân và những dấu ấn còn lại với thời gian: Từ những trang Châu bản và 26 tham luận khoa học, hãy kết nối dấu tích tại Hiền Sĩ – làng Thanh Lương với Mạch Huế Map để lan tỏa giá trị trung thực, thanh liêm và trách nhiệm cộng đồng.',
    criticalPrompt:
      'Từ sự kiện Đặng Văn Hòa dâng tấu xin giảm thuế cho dân năm 1837 dù bị phạt 6 tháng lương và hai nhiệm kỳ Tổng đốc Hà – Ninh (1835–1839, 1846–1847), em rút ra bài học gì về cách kiểm chứng sử liệu Châu bản và tinh thần trách nhiệm của người trẻ hôm nay?',
    interdisciplinaryLens: {
      history:
        'Đối chiếu Châu bản triều Nguyễn qua 4 triều Gia Long – Minh Mạng – Thiệu Trị – Tự Đức và hai giai đoạn Tổng đốc Hà – Ninh riêng biệt (1835–1839 và 1846–1847).',
      econLaw:
        'Chính sách miễn giảm tô thuế năm 1837, điều chỉnh thời vụ thu thuế năm 1838, công tác trị thủy – thủy lợi và kỷ luật hành chính trong bộ máy nhà nước quân chủ.',
      contemporary:
        'Bảo tồn văn bia, gia phả Hán Nôm, di tích tại quê hương Hiền Sĩ và làng Thanh Lương gắn với chuyển đổi số sản phẩm sáng tạo tại Trạm Hành.',
    },
    worksheetSubtitle: 'Đọc sâu – Nhìn đa chiều – Nhận diện giá trị.',
    worksheetFooter:
      'Đọc phản biện không đơn thuần là tiếp nhận thông tin mà là quá trình kiểm chứng chứng cứ, xem xét bối cảnh và hình thành nhận định có căn cứ.',
    criticalStepOverrides: [
      {
        number: '01',
        title: 'Chắt lọc tinh hoa',
        subtitle: 'Nhận diện những giá trị cốt lõi từ trang sách.',
        bullets: [
          'Nhận diện ba giá trị nổi bật: nhân cách thanh liêm, tinh thần trách nhiệm và ý thức gìn giữ di sản.',
          'Ghi nhận dẫn chứng thực tiễn: xin giảm thuế (1837), điều chỉnh thu thuế theo mùa vụ (1838) và công tác trị thủy.',
          'Chú ý các nghiên cứu về giáo dục, văn hóa, di tích và tư liệu Hán Nôm gắn với họ Đặng.',
        ],
        productLabel: 'Sản phẩm nhỏ: Phiếu chắt lọc – Ba giá trị cốt lõi từ chân dung Lễ Trai Đặng Văn Hòa.',
        worksheetTitle: 'Chắt lọc tinh hoa – Những giá trị tôi khám phá',
        prompts: [
          'Sự kiện hoặc đóng góp của Đặng Văn Hòa mà tôi ấn tượng nhất:',
          'Dữ kiện lịch sử cụ thể (năm 1837, 1838 hoặc nhiệm kỳ quan trường) tôi muốn lưu giữ:',
          'Biểu hiện nổi bật nhất của phẩm chất thanh liêm – trách nhiệm trong trang sách:',
        ],
      },
      {
        number: '02',
        title: 'Lăng kính đa chiều',
        subtitle: 'Đối chiếu chứng cứ – Đánh giá khách quan.',
        bullets: [
          'Đối chiếu góc nhìn từ 26 tham luận đa ngành với nguồn Châu bản hành chính triều Nguyễn.',
          'Đặt sự kiện 1837 (bị phạt 6 tháng lương) và 1838 trong bối cảnh cơ chế quản lý triều đình đương thời.',
          'Phân biệt ghi chép trong Châu bản với nhận định nghiên cứu; tách rõ hai nhiệm kỳ Tổng đốc Hà – Ninh (1835–1839 và 1846–1847).',
        ],
        productLabel: 'Sản phẩm nhỏ: Phiếu đối chiếu sử liệu – Kiểm chứng bối cảnh và mốc thời gian.',
        worksheetTitle: 'Lăng kính đa chiều – Những chứng cứ tôi đối chiếu',
        prompts: [
          'Châu bản triều Nguyễn cung cấp bằng chứng gì về hoạt động thực tế của Đặng Văn Hòa?',
          'Vì sao cần phân biệt dữ kiện gốc với nhận định và tách rõ hai giai đoạn 1835–1839, 1846–1847?',
          'Khi đặt quyết định xin giảm thuế năm 1837 vào bối cảnh đương thời, tôi nhìn nhận vấn đề thế nào?',
        ],
      },
      {
        number: '03',
        title: 'Kết nối thực tiễn',
        subtitle: 'Từ nhận thức lịch sử đến trách nhiệm hôm nay.',
        bullets: [
          'Nhìn nhận giá trị của sự trung thực, tinh thần cống hiến và trách nhiệm với cộng đồng thay vì chỉ ghi nhớ tên tuổi.',
          'Tiếp cận Châu bản, tư liệu Hán Nôm, văn bia và di tích tại Hiền Sĩ, làng Thanh Lương bằng phương pháp khoa học.',
          'Chuyển hóa hiểu biết thành sản phẩm lan tỏa tri thức lịch sử địa phương tại Trạm Hành.',
        ],
        productLabel: 'Sản phẩm nhỏ: Phiếu kết nối – Từ dấu ấn danh nhân đến hành động học đường.',
        worksheetTitle: 'Kết nối thực tiễn – Bài học tôi rút ra',
        prompts: [
          'Phẩm chất nào của Lễ Trai Đặng Văn Hòa có ý nghĩa thiết thực nhất với học sinh hôm nay?',
          'Làm thế nào để biến tư liệu Hán Nôm, văn bia và di tích làng Thanh Lương – Hiền Sĩ trở nên gần gũi với bạn trẻ?',
          'Sản phẩm sáng tạo nào tại Trạm Hành (Mạch Huế Map / Mindmap / Podcast) tôi muốn thực hiện để lan tỏa câu chuyện danh nhân?',
        ],
      },
    ],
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
  {
    id: 'hueconlaivoidisan',
    shortName: 'Huế còn lại với di sản',
    name: 'Kinh thành Huế · Trung tâm Bảo tồn Di tích Cố đô',
    category: 'di-tich',
    categoryLabel: 'Di sản · Khảo cứu Huế',
    adminAfterMerge: 'Phường Phú Xuân, Thành phố Huế (Quần thể Di tích Cố đô Huế)',
    coords: [16.4697, 107.5778],
    bookTitle: 'Huế còn lại với di sản',
    subtitle: 'Đọc di sản – Hiểu chiều sâu – Khám phá giá trị',
    author: 'TS. Phan Thanh Hải',
    publisher: 'Nhà xuất bản Hà Nội · VietnamBook',
    libCode: 'NTT-HUE-DT04',
    shelfLocation: 'Kệ Di tích & Bảo tồn Di sản · Tầng 2 · Ngăn A2',
    availableCopies: 5,
    totalCopies: 6,
    coverTone: '#2E5B50',
    shortDesc:
      'Tập hợp 26 chuyên đề khảo cứu về di sản văn hóa Huế: từ kiến trúc cung đình, di sản tư liệu Hán Nôm, văn hóa phi vật thể, tín ngưỡng tôn giáo đến công cuộc bảo tồn đương đại.',
    chapter1Excerpt:
      'Huế còn lại với di sản — Đọc di sản – Hiểu chiều sâu – Khám phá giá trị:\n\nNếu di sản là những dấu vết lưu giữ ký ức của một vùng đất, thì đọc di sản chính là cách để chúng ta tìm lại những câu chuyện, giá trị và chiều sâu văn hóa đã làm nên bản sắc Huế.\n\nHuế còn lại với di sản của TS. Phan Thanh Hải là tập hợp 26 chuyên đề khảo cứu được đúc kết từ quá trình nghiên cứu, quản lý và bảo tồn di sản văn hóa Huế. Cuốn sách mở ra những góc nhìn đa dạng về di sản Cố đô, từ kiến trúc, lịch sử, văn hóa cung đình đến các giá trị văn hóa phi vật thể, di sản tư liệu và những vấn đề đặt ra trong công cuộc bảo tồn di sản hiện nay.\n\nKhông chỉ giúp người đọc nhận diện những giá trị đã được lưu giữ qua thời gian, tác phẩm còn gợi mở những suy nghĩ về trách nhiệm bảo tồn, phát huy di sản trong đời sống đương đại. Qua từng chuyên đề, Huế hiện lên không chỉ như một vùng đất giàu dấu tích lịch sử mà còn là không gian văn hóa sống động, nơi quá khứ, hiện tại và tương lai cùng gặp gỡ.',
    highlights: [
      '26 chuyên đề khảo cứu chuyên sâu của TS. Phan Thanh Hải về Quần thể Di tích Cố đô Huế và di sản tư liệu triều Nguyễn.',
      'Bao quát 5 mạch di sản cốt lõi: kiến trúc cung đình, di sản tư liệu Hán Nôm, văn hóa phi vật thể, tín ngưỡng tôn giáo và bài toán bảo tồn.',
      'Kết nối trực tiếp từ trang sách sang bản đồ Mạch Huế Map và phiếu đọc phản biện 3 bước tại Trạm Ngẫm – Trạm Hành.',
    ],
    sliceHeading: 'Những mạch di sản mở ra từ trang sách',
    sliceSections: [
      {
        number: '01',
        title: 'Kiến trúc và di tích cung đình',
        body: 'Khám phá những dấu ấn kiến trúc, quy hoạch kinh thành, cung điện và lăng tẩm triều Nguyễn như những biểu tượng của mỹ thuật, kỹ thuật xây dựng truyền thống và tư duy phong thủy hài hòa giữa con người với thiên nhiên xứ Huế.',
      },
      {
        number: '02',
        title: 'Di sản tư liệu và Hán Nôm',
        body: 'Hệ thống hóa Châu bản, Mộc bản, văn bia Ngự chế và kho tàng văn tự Hán Nôm triều Nguyễn — nguồn sử liệu xác thực lưu giữ trí tuệ quản trị quốc gia, điển lễ và ký ức văn hóa của vùng đất Cố đô.',
      },
      {
        number: '03',
        title: 'Văn hóa phi vật thể và nghệ thuật',
        body: 'Từ Nhã nhạc cung đình, Ca Huế trên sông Hương, nghệ thuật tuồng, lễ hội dân gian đến các làng nghề thủ công truyền thống, phản ánh tâm hồn tinh tế và sức sáng tạo bền bỉ của người Huế qua nhiều thế hệ.',
      },
      {
        number: '04',
        title: 'Tín ngưỡng và tôn giáo',
        body: 'Làm rõ sự giao thoa đặc sắc giữa Phật giáo xứ Huế, hệ thống cổ tự bên sông Hương, tín ngưỡng thờ Mẫu, đền miếu cung đình và đời sống tâm linh cộng đồng làng xã Thuận Hóa – Phú Xuân.',
      },
      {
        number: '05',
        title: 'Bảo tồn và phát huy giá trị di sản',
        body: 'Đặt ra những bài toán thực tiễn về trùng tu thích ứng, giữ gìn cảnh quan đô thị di sản, ứng dụng công nghệ số trong lưu trữ và khơi dậy trách nhiệm đồng hành của thế hệ trẻ trong đời sống hôm nay.',
      },
    ],
    reflectionQuestions: [
      'Trong 5 mạch di sản của cuốn sách, mạch di sản nào gợi cho bạn nhiều trăn trở hoặc hứng thú tìm hiểu sâu nhất?',
      'Sự gắn kết giữa di tích vật thể, di sản phi vật thể và di sản tư liệu Hán Nôm tạo nên sức sống gì cho văn hóa Huế?',
      'Người trẻ có thể đóng góp gì để di sản không chỉ được lưu giữ trong bảo tàng mà hiện diện sống động trong đời sống hôm nay?',
    ],
    practicalJourneyNote:
      'Từ hiểu biết đến khám phá: Mỗi chuyên đề trong “Huế còn lại với di sản” là một mảnh ghép để bạn nối thành Mạch Huế Map — tự tay xâu chuỗi các di tích, câu chuyện và giá trị di sản ngay trên bản đồ Thành phố Huế.',
    criticalPrompt:
      'Làm thế nào để giải quyết hài hòa bài toán bảo tồn nguyên vẹn giá trị gốc của di sản Huế với yêu cầu phát triển đô thị sáng tạo và du lịch bền vững trong đời sống đương đại?',
    interdisciplinaryLens: {
      history:
        '26 chuyên đề tái hiện tiến trình hình thành, hưng thịnh và biến động của hệ thống di sản cung đình – dân gian Huế qua nhiều giai đoạn lịch sử.',
      econLaw:
        'Khung pháp lý Luật Di sản văn hóa, cơ chế quản lý Quần thể Di tích Cố đô Huế và bài toán kinh tế du lịch di sản có trách nhiệm.',
      contemporary:
        'Kết nối di sản với giới trẻ qua bản đồ số Mạch Huế Map, dữ liệu 3D, tư liệu QR và các sản phẩm truyền thông học đường.',
    },
    worksheetSubtitle: 'Đọc một chuyên đề – Khám phá một giá trị – Hình thành một góc nhìn.',
    worksheetFooter: 'Đọc để hiểu giá trị – Suy ngẫm để có góc nhìn – Kết nối để hình thành trách nhiệm.',
    criticalStepOverrides: [
      {
        number: '01',
        title: 'Chắt lọc tinh hoa',
        subtitle: 'Những giá trị nào cần được khám phá?',
        bullets: [
          'Lựa chọn 1 chuyên đề hoặc mạch di sản tiêu biểu trong 26 chuyên đề của cuốn sách.',
          'Xác định giá trị cốt lõi về lịch sử, kiến trúc, tư liệu hoặc đời sống văn hóa được nêu.',
          'Ghi lại dẫn chứng, số liệu, tên công trình hoặc nhân vật khảo cứu quan trọng.',
        ],
        productLabel: 'Sản phẩm nhỏ: Phiếu chắt lọc di sản – Những giá trị tôi khám phá từ trang sách.',
        worksheetTitle: 'Chắt lọc tinh hoa – Những giá trị tôi khám phá',
        prompts: [
          'Chuyên đề / mạch di sản tôi lựa chọn khảo cứu:',
          'Giá trị nổi bật của di sản được TS. Phan Thanh Hải lý giải:',
          'Dẫn chứng, mốc lịch sử hoặc tư liệu Hán Nôm – hiện vật tiêu biểu:',
          'Trích dẫn hoặc thông điệp đắt giá nhất trong chuyên đề:',
        ],
      },
      {
        number: '02',
        title: 'Lăng kính đa chiều',
        subtitle: 'Di sản được nhìn nhận từ những góc độ nào?',
        bullets: [
          'Đọc di sản bằng sự chủ động, nhìn nhận bằng tư duy phản biện và kết nối liên môn.',
          'Đặt vấn đề bảo tồn di sản trong mối quan hệ với pháp luật, kinh tế du lịch và cộng đồng.',
          'Phân biệt dữ kiện khảo cứu từ tác giả với góc nhìn, câu hỏi phản biện của riêng bản thân.',
        ],
        productLabel: 'Sản phẩm nhỏ: Phiếu đối chiếu – Góc nhìn về di sản và những vấn đề cần suy ngẫm.',
        worksheetTitle: 'Lăng kính đa chiều – Những điều tôi suy ngẫm',
        prompts: [
          'Dưới góc nhìn lịch sử – văn hóa, di sản này giữ vai trò gì với bản sắc Huế?',
          'Dưới góc nhìn bảo tồn, pháp luật và kinh tế, thách thức lớn nhất hiện nay là gì?',
          'Điều gì khiến tôi băn khoăn hoặc muốn đối chiếu thêm với thực tế địa phương?',
          'Góc nhìn riêng của người trẻ khi tiếp cận vấn đề di sản này:',
        ],
      },
      {
        number: '03',
        title: 'Kết nối thực tiễn',
        subtitle: 'Di sản có ý nghĩa gì với cuộc sống hôm nay?',
        bullets: [
          'Liên hệ hiểu biết từ sách với không gian di sản đang hiện hữu tại Thành phố Huế.',
          'Xác định trách nhiệm cá nhân và cộng đồng học sinh trong việc gìn giữ giá trị di sản.',
          'Chuyển hóa ý tưởng thành tuyến điểm trên Mạch Huế Map, Sơ đồ tư duy hoặc Podcast.',
        ],
        productLabel: 'Sản phẩm nhỏ: Phiếu kết nối – Từ hiểu biết về di sản đến trách nhiệm của người trẻ.',
        worksheetTitle: 'Kết nối thực tiễn – Những điều tôi nhận ra',
        prompts: [
          'Trang sách giúp tôi nhìn nhận lại không gian di sản Huế quanh mình như thế nào?',
          'Dấu ấn vật thể, phi vật thể hoặc tư liệu nào cần được ưu tiên bảo vệ – lan tỏa?',
          'Học sinh THPT Nguyễn Trường Tộ có thể hành động cụ thể ra sao để giữ gìn di sản?',
          'Ý tưởng nối điểm di sản này vào Mạch Huế Map hoặc sản phẩm sáng tạo Trạm Hành:',
        ],
      },
    ],
    model3dBadge: 'SÁCH KHẢO CỨU DI SẢN · 3D TƯƠNG TÁC',
    model3dTitle: 'Huế còn lại với di sản – TS. Phan Thanh Hải',
    book3d: {
      front: '/assets/books/hue-di-san-front.jpg',
      spine: '/assets/books/hue-di-san-spine.jpg',
      back: '/assets/books/hue-di-san-back.jpg',
      foreEdge: '/assets/books/hue-di-san-edge.jpg',
      boardColor: '#8eb5a2',
      editionNote: 'Ấn bản Nhà xuất bản Hà Nội · VietnamBook · Kèm dải ruy-băng đỏ',
    },
    hotspots: [
      {
        name: 'Bìa trước — Huế còn lại với di sản',
        desc: 'Tập hợp 26 chuyên đề khảo cứu về di sản văn hóa Huế của TS. Phan Thanh Hải.',
        cam: { pos: [0, 0, 3.65], target: [0, 0, 0] },
      },
      {
        name: 'Gáy sách — Mã kho NTT-HUE-DT04',
        desc: 'Đặt tại Kệ Di tích & Bảo tồn Di sản · Tầng 2 · Ngăn A2, Thư viện THPT Nguyễn Trường Tộ.',
        cam: { pos: [-3.15, 0, 0.02], target: [-0.35, 0, 0] },
      },
      {
        name: 'Bìa sau — Tóm tắt 26 chuyên đề khảo cứu',
        desc: 'Gợi mở mạch nối giữa nghiên cứu di sản và trải nghiệm thực địa tại Thành phố Huế.',
        cam: { pos: [0, 0, -3.65], target: [0, 0, 0] },
      },
    ],
  },
  {
    id: 'thienmu',
    shortName: 'Kiến trúc chùa Thiên Mụ',
    name: 'Chùa Thiên Mụ · Đồi Hà Khê',
    category: 'di-tich',
    categoryLabel: 'Di tích · Kiến trúc Huế',
    adminAfterMerge: 'Phường Kim Long, Thành phố Huế (Đồi Hà Khê, tả ngạn sông Hương)',
    coords: [16.4533, 107.5453],
    bookTitle: 'Kiến trúc chùa Thiên Mụ',
    subtitle: 'Mở trang sách – Khám phá dấu ấn kiến trúc',
    author: 'Hà Xuân Dương',
    publisher: 'Nhà xuất bản Đà Nẵng',
    libCode: 'NTT-HUE-DT03',
    shelfLocation: 'Kệ Di tích & Kiến trúc Huế · Tầng 2 · Ngăn A1',
    availableCopies: 4,
    totalCopies: 5,
    coverTone: '#1E4352',
    shortDesc:
      'Khám phá chùa Thiên Mụ dưới góc nhìn công trình kiến trúc di sản: từ địa thế đồi Hà Khê, biến đổi lịch sử đến cấu trúc ngoại vi và nội tự.',
    chapter1Excerpt:
      'Kiến trúc chùa Thiên Mụ — Mở trang sách, khám phá dấu ấn kiến trúc:\n\nNếu muốn khám phá chùa Thiên Mụ không chỉ qua vẻ đẹp quen thuộc bên dòng sông Hương mà còn qua từng lớp không gian, kết cấu và nghệ thuật tạo hình, Kiến trúc chùa Thiên Mụ của Hà Xuân Dương sẽ mở ra một hành trình tìm hiểu đầy thú vị.\n\nTừ địa thế đồi Hà Khê đến tư duy quy hoạch cảnh quan, từ những biến đổi kiến trúc qua các thời kỳ lịch sử đến hệ thống công trình ngoại vi và nội tự, cuốn sách giúp người đọc nhận diện chùa Thiên Mụ dưới góc nhìn của một công trình kiến trúc di sản.\n\nKhông chỉ dừng lại ở việc giới thiệu những công trình tiêu biểu, nội dung sách còn gợi mở mối quan hệ giữa kiến trúc và thiên nhiên, giữa tư duy quy hoạch và nghệ thuật tạo hình. Qua từng chi tiết, chùa Thiên Mụ hiện lên như một tổng thể hài hòa, nơi dấu ấn cung đình Huế hòa quyện cùng nét mềm mại của cảnh quan và tinh hoa thủ công truyền thống.',
    highlights: [
      'Phân tích địa thế đồi Hà Khê với thế đất hồi long, minh đường tụ thủy sông Hương và quy hoạch mặt bằng giật cấp.',
      'Hệ thống hóa tiến trình lịch sử từ khởi lập 1601, đại trùng tu 1710–1715 đến thời vua Thiệu Trị xây tháp Phước Duyên.',
      'Giải mã cấu trúc khu vực ngoại vi (Nghi Môn, trụ biểu, nhà bia, Đại Hồng Chung) và nội tự trùng thiềm điệp ốc.',
    ],
    sliceHeading: 'Những lát cắt về kiến trúc chùa Thiên Mụ',
    sliceSections: [
      {
        number: '01',
        title: 'Địa thế đồi Hà Khê và tư duy quy hoạch cảnh quan',
        body: 'Chùa Thiên Mụ tọa lạc trên đồi Hà Khê, ở tả ngạn sông Hương, với thế đất hồi long, phía trước là minh đường tụ thủy và phía sau có vùng đồi làm hậu chẩm. Thay vì san phẳng địa hình, người xưa đã nương theo độ dốc tự nhiên để tổ chức mặt bằng giật cấp, tạo nên trục không gian đi lên và sự hòa quyện giữa kiến trúc với cảnh quan sông núi.',
      },
      {
        number: '02',
        title: 'Tiến trình hình thành và biến đổi quy mô qua các giai đoạn lịch sử',
        body: 'Từ thời kỳ khởi lập năm 1601 dưới chúa Nguyễn Hoàng, chùa Thiên Mụ trải qua nhiều giai đoạn xây dựng và tu bổ. Đặc biệt, cuộc đại trùng tu dưới thời chúa Nguyễn Phúc Chu (1710–1715) đã mở rộng quy mô, hình thành nhiều công trình quan trọng cùng Đại Hồng Chung và bia đá Ngự kiến Thiên Mụ tự. Dưới triều Nguyễn, diện mạo chùa tiếp tục được điều chỉnh, nổi bật với việc xây dựng tháp Phước Duyên, đình Hương Nguyện và hệ thống nhà bia thời vua Thiệu Trị.',
      },
      {
        number: '03',
        title: 'Kiến trúc và mỹ thuật khu vực ngoại vi',
        body: 'Không gian phía trước Nghi Môn được tổ chức theo trục cảnh quan từ bến thuyền lên đồi, gồm hệ thống bậc cấp, bốn trụ biểu, nền móng Hương Nguyện Đình, các bi đình, nhà bia, nhà chứa Đại Hồng Chung và tháp Phước Duyên. Mỗi công trình mang đặc điểm riêng về hình khối, kết cấu và nghệ thuật trang trí, góp phần tạo nên diện mạo đặc sắc cho khu vực ngoại vi.',
      },
      {
        number: '04',
        title: 'Kiến trúc và mỹ thuật khu vực nội tự',
        body: 'Bước qua Nghi Môn, không gian chùa trở nên khép kín, tĩnh tại và đăng đối. Từ gác chuông, gác trống đến Điện Đại Hùng, Điện Địa Tạng và Điện Quán Âm, các công trình thể hiện sự phong phú trong kết cấu và nghệ thuật kiến trúc truyền thống. Nổi bật là kiểu thức trùng thiềm điệp ốc, hệ khung gỗ lim, mái ngói lưu ly và nghệ thuật trang trí mang đậm dấu ấn cung đình Huế.',
      },
      {
        number: '05',
        title: 'Giá trị quy hoạch và nghệ thuật tạo hình',
        body: 'Kiến trúc chùa Thiên Mụ là sự kết hợp hài hòa giữa tính nghiêm trang, đăng đối của kiến trúc cung đình và nét mềm mại của cảnh quan dân gian. Đồng thời, công trình lưu giữ nhiều dấu ấn của nghệ thuật thủ công truyền thống như mộc nhà rường, đúc đồng, chạm khắc đá, đắp nổi vữa vôi và khảm sành sứ – pháp lam.',
      },
    ],
    reflectionQuestions: [
      'Địa thế đồi Hà Khê đã ảnh hưởng như thế nào đến cách tổ chức không gian kiến trúc chùa Thiên Mụ?',
      'Những giai đoạn lịch sử nào đã góp phần làm thay đổi diện mạo và quy mô của ngôi chùa?',
      'Điều gì tạo nên sự khác biệt giữa không gian ngoại vi và khu vực nội tự?',
      'Nếu được lựa chọn một công trình để tìm hiểu sâu hơn, bạn muốn khám phá công trình nào và vì sao?',
    ],
    practicalJourneyNote:
      'Những giá trị kiến trúc của chùa Thiên Mụ không chỉ nằm trong các công trình cổ mà còn hiện diện qua từng chi tiết quy hoạch, kết cấu và nghệ thuật tạo hình. Hãy tìm đọc, quan sát và đối chiếu những điều được ghi lại trong sách với không gian di sản hôm nay.',
    criticalPrompt:
      'Tư duy nương theo địa hình tự nhiên đồi Hà Khê và sự kết hợp giữa kiến trúc cung đình với thủ công truyền thống ở chùa Thiên Mụ gợi ra bài học gì cho bảo tồn và quy hoạch đô thị di sản Huế hiện nay?',
    interdisciplinaryLens: {
      history:
        'Tiến trình kiến tạo từ chúa Nguyễn Hoàng (1601), chúa Nguyễn Phúc Chu (1710–1715) đến triều Nguyễn thời vua Thiệu Trị gắn với vị thế chính trị – văn hóa xứ Đàng Trong và kinh đô Huế.',
      econLaw:
        'Quy hoạch bảo vệ cảnh quan đôi bờ sông Hương, đồi Hà Khê và hành lang pháp lý bảo tồn công trình kiến trúc gỗ lim, pháp lam, sành sứ truyền thống.',
      contemporary:
        'Ứng dụng bản đồ số, Sơ đồ tư duy không gian và Podcast kể chuyện kiến trúc giúp học sinh khám phá lớp lang di sản thay vì chỉ tham quan bề mặt.',
    },
    criticalStepOverrides: [
      {
        number: '01',
        title: 'Chắt lọc tinh hoa',
        subtitle: 'Điều gì đáng lưu giữ?',
        bullets: [
          'Lựa chọn những thông tin, chi tiết kiến trúc và tư liệu có giá trị nổi bật.',
          'Xác định nội dung trọng tâm về địa thế, quy hoạch, kết cấu và nghệ thuật tạo hình.',
          'Ghi lại dữ kiện, thuật ngữ và dẫn chứng từ trang sách.',
        ],
        productLabel: 'Phiếu chắt lọc kiến trúc – 3 điều đáng nhớ từ trang sách',
        worksheetTitle: 'Chắt lọc tinh hoa – Những điều tôi khám phá',
        prompts: [
          'Công trình hoặc chi tiết kiến trúc tôi ấn tượng nhất:',
          'Điều tôi học được từ trang sách:',
          'Dữ kiện, thuật ngữ hoặc dẫn chứng tôi muốn lưu lại:',
        ],
      },
      {
        number: '02',
        title: 'Lăng kính đa chiều',
        subtitle: 'Kiến trúc được nhìn nhận như thế nào?',
        bullets: [
          'Đặt câu hỏi về cách tổ chức không gian, hình khối, kết cấu và nghệ thuật trang trí.',
          'Xem xét mối quan hệ giữa kiến trúc với địa hình, cảnh quan và bối cảnh lịch sử.',
          'Phân biệt thông tin được trình bày trong sách với suy nghĩ, nhận định của bản thân.',
        ],
        productLabel: 'Phiếu phân tích – Một công trình, nhiều góc nhìn',
        worksheetTitle: 'Lăng kính đa chiều – Những điều tôi suy ngẫm',
        prompts: [
          'Điều gì khiến tôi tò mò hoặc muốn tìm hiểu thêm?',
          'Kiến trúc công trình có mối quan hệ như thế nào với địa hình và cảnh quan?',
          'Tôi có thể nhìn nhận giá trị của công trình từ những góc độ nào khác?',
        ],
      },
      {
        number: '03',
        title: 'Kết nối thực tiễn',
        subtitle: 'Điều gì còn ý nghĩa trong hôm nay?',
        bullets: [
          'Liên hệ những giá trị kiến trúc trong sách với việc bảo tồn di sản chùa Thiên Mụ.',
          'Nhận diện những yếu tố cần gìn giữ trong quy hoạch, cảnh quan và nghệ thuật tạo hình.',
          'Hình thành suy nghĩ, đề xuất hoặc hành động phù hợp để giới thiệu di sản đến cộng đồng.',
        ],
        productLabel: 'Phiếu kết nối – Từ kiến thức kiến trúc đến nhận thức và hành động',
        worksheetTitle: 'Kết nối thực tiễn – Những điều tôi nhận ra',
        prompts: [
          'Nội dung trong sách giúp tôi hiểu thêm điều gì về chùa Thiên Mụ?',
          'Giá trị kiến trúc và nghệ thuật nào cần được gìn giữ, lan tỏa?',
          'Tôi có thể làm gì để giới thiệu di sản kiến trúc đến những người cùng lứa tuổi?',
        ],
      },
    ],
    model3dBadge: 'SÁCH ĐỊA CHÍ KIẾN TRÚC · 3D TƯƠNG TÁC',
    model3dTitle: 'Kiến trúc chùa Thiên Mụ – Hà Xuân Dương',
    book3d: {
      front: '/assets/books/thien-mu-front.jpg',
      spine: '/assets/books/thien-mu-spine.jpg',
      back: '/assets/books/thien-mu-back.jpg',
      foreEdge: '/assets/books/thien-mu-edge.jpg',
      boardColor: '#256fa8',
      editionNote: 'Ấn bản Nhà xuất bản Đà Nẵng · Kèm dải ruy-băng đỏ',
    },
    hotspots: [
      {
        name: 'Bìa trước — Kiến trúc chùa Thiên Mụ',
        desc: 'Tác phẩm nghiên cứu của Hà Xuân Dương về không gian và nghệ thuật tạo hình chùa Thiên Mụ.',
        cam: { pos: [0, 0, 3.65], target: [0, 0, 0] },
      },
      {
        name: 'Gáy sách — Mã kho NTT-HUE-DT03',
        desc: 'Đặt tại Kệ Di tích & Kiến trúc Huế · Tầng 2 · Ngăn A1, Thư viện THPT Nguyễn Trường Tộ.',
        cam: { pos: [-3.15, 0, 0.02], target: [-0.35, 0, 0] },
      },
      {
        name: 'Bìa sau — Tóm tắt & Dữ liệu thư viện',
        desc: 'Gợi mở đối chiếu giữa trang sách kiến trúc và trải nghiệm thực địa đồi Hà Khê.',
        cam: { pos: [0, 0, -3.65], target: [0, 0, 0] },
      },
    ],
  },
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
    publisher: 'Nhà xuất bản Thuận Hóa · Bài tựa TS. Trần Văn Dũng',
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
    sliceHeading: 'Những lát cắt về lời ca châu ngọc',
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
    book3d: {
      front: '/assets/books/loi-ca-chau-ngoc-front.jpg',
      spine: '/assets/books/loi-ca-chau-ngoc-spine.jpg',
      back: '/assets/books/loi-ca-chau-ngoc-back.jpg',
      foreEdge: '/assets/books/loi-ca-chau-ngoc-edge.jpg',
      boardColor: '#a6cdd0',
      editionNote: 'Ấn bản Nhà xuất bản Thuận Hóa · Kèm dải ruy-băng đỏ',
    },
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
