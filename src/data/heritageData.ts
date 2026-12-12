export type ResourceCategory = 'di-tich' | 'danh-nhan' | 'van-hoa';

export interface Hotspot3D {
  name: string;
  desc: string;
  cam: {
    pos: [number, number, number];
    target: [number, number, number];
  };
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
}

export const HERITAGE_ITEMS: HeritageItem[] = [
  {
    id: 'kinhthanh',
    shortName: 'Kinh thành Huế (Đại Nội)',
    name: 'Kinh thành Huế & Đại Nội – Ngọ Môn',
    category: 'di-tich',
    categoryLabel: 'Di tích · Kiến trúc',
    adminAfterMerge: 'Phường Phú Xuân, Thành phố Huế (trung tâm Bắc sông Hương sau sắp xếp)',
    coords: [16.4698, 107.5784],
    bookTitle: 'Kinh thành Huế – Kiến trúc & Lịch sử Triều Nguyễn',
    author: 'Phan Thuận An',
    publisher: 'NXB Thuận Hóa',
    libCode: 'NTT-HUE-DT01',
    shelfLocation: 'Kệ Địa chí Huế · Tầng 2 · Ngăn A3',
    availableCopies: 4,
    totalCopies: 6,
    coverTone: '#233f47',
    shortDesc:
      'Khám phá không gian Đại Nội – Ngọ Môn, cấu trúc 3 vòng thành và dấu tích quy hoạch đô thị triều Nguyễn.',
    chapter1Excerpt:
      'Chương 1 — Quy hoạch tổng thể Kinh đô Phú Xuân (trích đoạn đọc thử):\n\nVào đầu thế kỷ XIX, khi định đô tại Phú Xuân, triều Nguyễn không sao chép rập khuôn mô hình thành quách phương Bắc mà điều chỉnh linh hoạt theo địa hình sông Hương – núi Ngự Bình. Ba vòng thành đồng tâm (Kinh thành, Hoàng thành, Tử Cấm Thành) được kiến tạo theo trục Bắc – Nam lệch Đông Nam, tận dụng hệ thống sông Ngự Hà và Hộ Thành Hà vừa làm đường thủy giao thông, vừa đóng vai trò thoát lũ và điều hòa vi khí hậu.\n\nTại sao Ngọ Môn lại mở năm cửa với quy định nghiêm ngặt về tầng bậc đi lại, và cấu trúc ấy phản ánh trật tự quyền lực nào của nhà nước quân chủ? Mời bạn tìm mượn bản giấy mã NTT-HUE-DT01 tại Kệ Địa chí Huế để đọc trọn bộ bản vẽ mặt bằng cổ đối chiếu.',
    highlights: [
      'Giải mã cấu trúc phòng thủ 3 vòng thành (Kinh thành, Hoàng thành, Tử Cấm Thành) và mô hình kiến trúc Đại Nội – Ngọ Môn.',
      'Kèm hệ thống bản vẽ mặt bằng cổ đối chiếu với không gian đô thị Phường Phú Xuân hiện nay.',
      'Nguồn tư liệu gốc tin cậy để kiểm chứng các giai thoại dân gian về các công trình trong Đại Nội.',
    ],
    criticalPrompt:
      'Quy hoạch Kinh thành Huế cân bằng giữa quyền lực chính trị, thủy văn tự nhiên và đời sống dân cư thượng thành như thế nào trong quá khứ và hiện tại?',
    interdisciplinaryLens: {
      history: 'Bối cảnh định đô Phú Xuân thời Gia Long – Minh Mạng và kỹ thuật xây thành Vauban kết hợp truyền thống.',
      econLaw: 'Luật Di sản văn hóa trong bảo vệ vùng lõi di tích và chính sách giải tỏa, tái định cư khu vực Thượng Thành.',
      contemporary: 'Bài toán biến không gian cố đô từ "khu di tích đóng" thành di sản sống gắn với kinh tế đêm và giáo dục địa phương.',
    },
    model3dBadge: 'MÔ HÌNH KIẾN TRÚC 3D · ĐẠI NỘI HUẾ',
    model3dTitle: 'Quần thể Đại Nội – Ngọ Môn & Điện Thái Hòa',
    hotspots: [
      {
        name: 'Ngọ Môn & Lầu Ngũ Phụng',
        desc: 'Cổng chính phía Nam Hoàng thành gồm nền đài 5 cửa (cửa giữa dành riêng cho vua) và Lầu Ngũ Phụng lợp ngói lưu ly vàng – xanh.',
        cam: { pos: [0, 5.2, 13.5], target: [0, 1.8, 3.2] },
      },
      {
        name: 'Hồ Thái Dịch & Cầu Trung Đạo',
        desc: 'Trục thần đạo nối từ Ngọ Môn qua cầu Trung Đạo bắc ngang hồ Thái Dịch dẫn thẳng vào sân Đại Triều Nghi.',
        cam: { pos: [6.5, 4.5, 6.5], target: [0, 0.8, 0] },
      },
      {
        name: 'Điện Thái Hòa (Trùng thiềm điệp ốc)',
        desc: 'Trung tâm quyền lực triều Nguyễn, nơi diễn ra các lễ Đại triều với kiến trúc mái chồng diêm đặc trưng xứ Huế.',
        cam: { pos: [5.5, 4.8, -4.5], target: [0, 1.6, -3.8] },
      },
      {
        name: 'Hệ thống Hào nước & Tường Hoàng thành',
        desc: 'Thành gạch bao quanh hình vuông kết hợp hào nước hộ thành phòng thủ và điều hòa vi khí hậu đô thị.',
        cam: { pos: [-11, 8.5, 11], target: [0, 1.2, 0] },
      },
    ],
  },
  {
    id: 'nguyentruongto',
    shortName: 'THPT Nguyễn Trường Tộ',
    name: 'Không gian Di sản Danh nhân Nguyễn Trường Tộ',
    category: 'danh-nhan',
    categoryLabel: 'Danh nhân · Tư tưởng',
    adminAfterMerge: 'Phường Thuận Hóa, Thành phố Huế (trung tâm Nam sông Hương sau sắp xếp)',
    coords: [16.4616, 107.5882],
    bookTitle: 'Nguyễn Trường Tộ – Con người và Di thảo',
    author: 'Trương Bá Cần (biên soạn)',
    publisher: 'NXB Tổng hợp TP.HCM',
    libCode: 'NTT-HUE-DN02',
    shelfLocation: 'Kệ Danh nhân Lịch sử · Tầng 1 · Ngăn B2',
    availableCopies: 5,
    totalCopies: 8,
    coverTone: '#6f4e3d',
    shortDesc:
      'Tìm hiểu 58 bản điều trần canh tân đất nước và bối cảnh lịch sử thế kỷ XIX gắn với tên trường chúng ta.',
    chapter1Excerpt:
      'Chương 1 — Tế cấp bát điều & Khát vọng thực học (trích đoạn đọc thử):\n\nGiữa lúc triều đình nhà Nguyễn đứng trước sức ép của phương Tây vào thập niên 1860, Nguyễn Trường Tộ (1830–1871) đã dâng hàng loạt bản điều trần đề nghị cải cách toàn diện: từ sửa đổi lối học khoa cử sang "thực học", lập trường kỹ nghệ, khai mỏ, đóng tàu, đến cải cách thuế khóa và mở rộng ngoại giao đa phương.\n\nVì sao những đề xuất mang tầm nhìn vượt thời đại ấy lại không thể triển khai trọn vẹn dưới triều Tự Đức? Đọc bản gốc các điều trần trong mã sách NTT-HUE-DN02 sẽ giúp bạn tự trả lời thay vì tiếp nhận các nhận định giản đơn.',
    highlights: [
      'Tuyển tập đầy đủ 58 bản điều trần lịch sử cùng phần phiên âm, dịch nghĩa và chú giải bối cảnh thế kỷ XIX.',
      'Giúp học sinh THPT Nguyễn Trường Tộ đối chiếu trực tiếp tư tưởng canh tân giáo dục, khoa học – kỹ thuật của danh nhân mang tên trường.',
      'Tích hợp mã QR tại kệ sách O2O của thư viện trường để tra cứu nhanh từng chuyên đề.',
    ],
    criticalPrompt:
      'Những điều kiện thể chế, kinh tế và tâm lý xã hội nào ở thế kỷ XIX đã trở thành rào cản đối với các đề xuất canh tân của Nguyễn Trường Tộ?',
    interdisciplinaryLens: {
      history: 'Cuộc khủng hoảng triều Nguyễn giai đoạn 1858–1871 và cuộc tranh luận giữa phái thủ cựu – phái duy tân.',
      econLaw: 'Tư duy cải cách thuế khóa, bảo hộ phát minh kỹ thuật và quản trị hành chính công minh bạch.',
      contemporary: 'Tinh thần học tập gắn với thực tiễn và hội nhập quốc tế của học sinh THPT Nguyễn Trường Tộ hôm nay.',
    },
    model3dBadge: 'MÔ HÌNH KHÔNG GIAN 3D · DI SẢN NGUYỄN TRƯỜNG TỘ',
    model3dTitle: 'Không gian Học đường & Tư tưởng Canh tân NTT',
    hotspots: [
      {
        name: 'Khối Nhà học Truyền thống THPT Nguyễn Trường Tộ',
        desc: 'Biểu tượng tiếp nối tinh thần thực học, khai phóng và đổi mới giáo dục từ di sản danh nhân Nguyễn Trường Tộ.',
        cam: { pos: [0, 4.5, 11], target: [0, 1.6, 0] },
      },
      {
        name: 'Đài Tưởng niệm & Bia 58 Bản Điều trần',
        desc: 'Tôn vinh khát vọng canh tân đất nước thế kỷ XIX trên các lĩnh vực khoa học, kinh tế, giáo dục và ngoại giao.',
        cam: { pos: [4.5, 3, 5.5], target: [0, 1.2, 2.8] },
      },
    ],
  },
  {
    id: 'thienmu',
    shortName: 'Chùa Thiên Mụ',
    name: 'Chùa Thiên Mụ & Đồi Hà Khê',
    category: 'di-tich',
    categoryLabel: 'Di tích · Tín ngưỡng',
    adminAfterMerge: 'Phường Kim Long, Thành phố Huế (mở rộng không gian di sản phía Tây Bắc)',
    coords: [16.4534, 107.5449],
    bookTitle: 'Chùa Thiên Mụ – Lịch sử và Kiến trúc',
    author: 'Nhiều tác giả',
    publisher: 'NXB Thuận Hóa',
    libCode: 'NTT-HUE-DT05',
    shelfLocation: 'Kệ Địa chí Huế · Tầng 2 · Ngăn A5',
    availableCopies: 3,
    totalCopies: 5,
    coverTone: '#394b64',
    shortDesc:
      'Tiếp cận di tích qua lịch sử hình thành năm 1601, tháp Phước Duyên 7 tầng và cảnh quan bên dòng Hương.',
    chapter1Excerpt:
      'Chương 1 — Dấu ấn Nguyễn Hoàng trên đồi Hà Khê (trích đoạn đọc thử):\n\nNăm Tân Sửu (1601), khi vào trấn thủ Thuận Hóa, chúa Tiên Nguyễn Hoàng cho dựng chùa Thiên Mụ trên ngọn đồi Hà Khê nhìn ra sông Hương. Không chỉ là một cơ sở Phật giáo, ngôi chùa còn mang ý nghĩa quy tụ lòng dân trong buổi đầu mở cõi Đàng Trong. Đến năm 1844, vua Thiệu Trị cho xây tháp Phước Duyên hình bát giác cao 7 tầng — tạo nên đường nét kiến trúc không thể tách rời khỏi hình ảnh Cố đô.\n\nLàm thế nào để cân bằng giữa nhu cầu tham quan du lịch đại chúng và sự tĩnh lặng tôn nghiêm của không gian di tích?',
    highlights: [
      'Dịch chú trọn vẹn tấm bia đá khắc bài ký của chúa Nguyễn Phúc Chu (năm 1715) đặt tại chùa.',
      'Phân tích biểu tượng tháp Phước Duyên 7 tầng và mối liên hệ phong thủy với dòng sông Hương.',
      'Cung cấp góc nhìn đa chiều giữa bảo tồn di sản tâm linh và phát triển du lịch bền vững.',
    ],
    criticalPrompt:
      'Chùa Thiên Mụ giữ vai trò gì trong tiến trình văn hóa – lịch sử Đàng Trong và cần ứng xử thế nào khi di tích tâm linh trở thành điểm đến du lịch đông đúc?',
    interdisciplinaryLens: {
      history: 'Vai trò quy tụ cộng đồng của Phật giáo xứ Huế từ thời chúa Nguyễn Hoàng đến thế kỷ XX.',
      econLaw: 'Quản lý di tích quốc gia đặc biệt, quy hoạch hành lang xanh ven sông Hương tại Phường Kim Long.',
      contemporary: 'Ứng xử văn minh của du khách và giới trẻ tại không gian tín ngưỡng bản địa.',
    },
    model3dBadge: 'MÔ HÌNH KIẾN TRÚC 3D · CHÙA THIÊN MỤ',
    model3dTitle: 'Tháp Phước Duyên 7 Tầng & Đồi Hà Khê',
    hotspots: [
      {
        name: 'Tháp Phước Duyên 7 tầng bát giác',
        desc: 'Xây dựng năm 1844 dưới thời vua Thiệu Trị, cao 21m, mỗi tầng thờ một vị Phật, biểu tượng kiến trúc tiêu biểu xứ Huế.',
        cam: { pos: [0, 4.5, 9.5], target: [0, 3.2, 0] },
      },
      {
        name: 'Bia Ngự kiến Thiên Mụ tự (1715)',
        desc: 'Đặt trên lưng rùa đá bên cạnh tháp, khắc bài văn của chúa Nguyễn Phúc Chu ghi dấu lần trùng tu quy mô lớn.',
        cam: { pos: [4.2, 2.4, 4.2], target: [2.1, 0.9, 1.2] },
      },
      {
        name: 'Đồi Hà Khê & Bến sông Hương',
        desc: 'Thế đất nhìn ra dòng Hương Giang, kết hợp hài hòa giữa kiến trúc Phật giáo và cảnh quan sông núi.',
        cam: { pos: [-7, 6, 8], target: [0, 1.8, 0] },
      },
    ],
  },
  {
    id: 'nhanhac',
    shortName: 'Duyệt Thị Đường',
    name: 'Duyệt Thị Đường – Không gian Nhã nhạc Cung đình',
    category: 'van-hoa',
    categoryLabel: 'Nghệ thuật · Di sản UNESCO',
    adminAfterMerge: 'Phường Phú Xuân, Thành phố Huế (Quần thể Di tích Cố đô Huế)',
    coords: [16.4706, 107.5799],
    bookTitle: 'Âm nhạc cung đình triều Nguyễn',
    author: 'Nguyễn Thuyết Phong',
    publisher: 'NXB Thuận Hóa',
    libCode: 'NTT-HUE-VH03',
    shelfLocation: 'Kệ Văn hóa Nghệ thuật · Tầng 2 · Ngăn C1',
    availableCopies: 3,
    totalCopies: 4,
    coverTone: '#3f5b51',
    shortDesc:
      'Nhìn Nhã nhạc như một di sản sống tại nhà hát cổ nhất Việt Nam và cách thế hệ trẻ tiếp nhận hôm nay.',
    chapter1Excerpt:
      'Chương 1 — Biên chế Đại nhạc, Tiểu nhạc và không gian Duyệt Thị Đường (trích đoạn đọc thử):\n\nĐược xây dựng năm 1826 dưới thời vua Minh Mạng, Duyệt Thị Đường là nhà hát hoàng gia cổ nhất còn tồn tại ở Việt Nam. Dưới mái vòm gỗ lim vẽ tinh tú, các ban nhạc cung đình thực hành hai hệ thống khí nhạc chủ đạo: Đại nhạc (kèn bóp, trống chiến, chũm chọe mang tính uy nghi trong tế lễ) và Tiểu nhạc (đàn tranh, tỳ bà, nhị, nguyệt, sáo trúc tạo âm sắc thanh tao trong yến tiệc).\n\nViệc sân khấu hóa Nhã nhạc phục vụ du lịch hiện nay đang giúp bảo tồn hay làm biến đổi chuẩn mực nghệ thuật truyền thống?',
    highlights: [
      'Hệ thống hóa biên chế dàn Đại nhạc – Tiểu nhạc, nhạc khí truyền thống và chức năng nghi lễ cung đình.',
      'Có bản ký âm các bài bản cổ làm cơ sở đối chiếu giữa biểu diễn bảo tồn và sân khấu hóa đương đại.',
      'Gợi mở nhiều chủ đề tranh biện về cách đưa Nhã nhạc đến gần hơn với khán giả Gen Z.',
    ],
    criticalPrompt:
      'Làm thế nào để đưa Nhã nhạc cung đình đến gần hơn với học sinh thế hệ số mà không làm mất tính chuẩn mực của di sản phi vật thể?',
    interdisciplinaryLens: {
      history: 'Sự kế thừa và chuẩn hóa âm nhạc lễ nghi dưới triều Nguyễn thế kỷ XIX.',
      econLaw: 'Cam kết bảo vệ Di sản văn hóa phi vật thể đại diện của nhân loại (UNESCO) và bản quyền truyền thống.',
      contemporary: 'Phối hợp âm thanh truyền thống với sân khấu học đường và nền tảng nghe nhìn số.',
    },
    model3dBadge: 'MÔ HÌNH KIẾN TRÚC 3D · DUYỆT THỊ ĐƯỜNG',
    model3dTitle: 'Nhà hát Duyệt Thị Đường – Không gian Nhã nhạc',
    hotspots: [
      {
        name: 'Sân khấu Biểu diễn Hoàng gia',
        desc: 'Nhà hát cổ nhất còn tồn tại của Việt Nam (xây dựng năm 1826), nơi trình diễn Nhã nhạc và Tuồng cung đình.',
        cam: { pos: [0, 4.2, 9.5], target: [0, 1.6, 0] },
      },
      {
        name: 'Hệ cột gỗ Lim & Trần vòm tinh tú',
        desc: 'Không gian cộng hưởng âm thanh tự nhiên cho biên chế dàn Đại nhạc và Tiểu nhạc triều Nguyễn.',
        cam: { pos: [5.5, 3.8, 5.5], target: [0, 1.8, 0] },
      },
    ],
  },
  {
    id: 'amthuc',
    shortName: 'Vỹ Dạ – Cồn Hến',
    name: 'Không gian Văn hóa & Ẩm thực Vỹ Dạ – Cồn Hến',
    category: 'van-hoa',
    categoryLabel: 'Ẩm thực · Đời sống',
    adminAfterMerge: 'Phường Vỹ Dạ, Thành phố Huế (bờ Nam hạ lưu sông Hương)',
    coords: [16.4765, 107.6038],
    bookTitle: 'Món ngon xứ Huế & Văn hóa ẩm thực Huế',
    author: 'Hoàng Thị Kim Cúc',
    publisher: 'NXB Thuận Hóa',
    libCode: 'NTT-HUE-VH04',
    shelfLocation: 'Kệ Văn hóa Đời sống · Tầng 2 · Ngăn C4',
    availableCopies: 4,
    totalCopies: 6,
    coverTone: '#6e6043',
    shortDesc:
      'Từ nguyên liệu dân dã Cồn Hến đến phép tắc thưởng thức nhà rường Vỹ Dạ – ẩm thực kể câu chuyện nếp sống.',
    chapter1Excerpt:
      'Chương 1 — Triết lý hài hòa ngũ vị trong gian bếp xứ Huế (trích đoạn đọc thử):\n\nẨm thực Huế không tách rời khỏi hệ sinh thái sông nước – vườn tược của vùng Vỹ Dạ – Cồn Hến. Từ con hến nhỏ bé dưới đáy sông Hương tạo nên tô cơm hến đậm vị mắm ruốc, rau sống, tóp mỡ, đến những mâm cỗ tỉa hoa tỉ mỉ trong các nhà rường cổ, tất cả đều xoay quanh nguyên lý cân bằng hàn – nhiệt và sự tiết chế trong khẩu phần.\n\nTại sao cùng một món bún bò hay cơm hến nhưng khi thương mại hóa ở các đô thị lớn lại thay đổi hương vị? Cuốn sách kinh điển của cô giáo Hoàng Thị Kim Cúc giúp người đọc đối chiếu công thức gốc chuẩn mực.',
    highlights: [
      'Cẩm nang kinh điển đúc kết từ chương trình nữ công gia chánh tại Huế, chuẩn xác từng công đoạn gia giảm.',
      'Lý giải triết lý hài hòa ngũ vị – âm dương và tính thẩm mỹ trong mâm cơm người Huế.',
      'Giúp phân biệt nét tinh tế bản địa của ẩm thực Vỹ Dạ – Cồn Hến với các biến thể thương mại.',
    ],
    criticalPrompt:
      'Ẩm thực Huế phản ánh sự giao thoa giữa văn hóa cung đình và đời sống bình dân xứ Huế như thế nào?',
    interdisciplinaryLens: {
      history: 'Sự chuyển lưu từ bếp ăn phủ chúa, cung đình ra nếp nhà rường dân gian Vỹ Dạ.',
      econLaw: 'Bảo hộ chỉ dẫn địa lý, an toàn thực phẩm và phát triển kinh tế đêm từ ẩm thực bản địa.',
      contemporary: 'Định vị thương hiệu "Huế – Kinh đô Ẩm thực" trước xu hướng ẩm thực nhanh (fast-food).',
    },
    model3dBadge: 'MÔ HÌNH KHÔNG GIAN 3D · NHÀ RƯỜNG VỸ DẠ',
    model3dTitle: 'Không gian Nhà rường & Văn hóa Ẩm thực Vỹ Dạ',
    hotspots: [
      {
        name: 'Kiến trúc Nhà rường 3 gian 2 chái',
        desc: 'Không gian sinh hoạt truyền thống giữa vườn cây xanh Vỹ Dạ – Cồn Hến, lưu giữ nếp gia phong và nghệ thuật ẩm thực Huế.',
        cam: { pos: [0, 4.2, 9.8], target: [0, 1.5, 0] },
      },
      {
        name: 'Bình phong & Sân vườn',
        desc: 'Bố cục phong thủy truyền thống tạo sự tĩnh tại, gắn kết thiên nhiên với nghệ thuật bày biện mâm cỗ Huế.',
        cam: { pos: [5.2, 3.5, 6.2], target: [0, 1.1, 2.2] },
      },
    ],
  },
  {
    id: 'cahue',
    shortName: 'Bến Tòa Khâm – Sông Hương',
    name: 'Không gian Diễn xướng Ca Huế trên Sông Hương',
    category: 'van-hoa',
    categoryLabel: 'Nghệ thuật · Diễn xướng',
    adminAfterMerge: 'Phường Thuận Hóa, Thành phố Huế (trục cảnh quan sông Hương)',
    coords: [16.4664, 107.5898],
    bookTitle: 'Ca Huế – Lịch sử và Nghệ thuật',
    author: 'Văn Lang & Dương Bích Hà',
    publisher: 'NXB Âm nhạc',
    libCode: 'NTT-HUE-VH06',
    shelfLocation: 'Kệ Văn hóa Nghệ thuật · Tầng 2 · Ngăn C6',
    availableCopies: 2,
    totalCopies: 4,
    coverTone: '#7c4c3f',
    shortDesc:
      'Tìm hiểu không gian diễn xướng thính phòng, điệu Bắc – điệu Nam và câu chuyện giữ gìn nghệ thuật trên sông.',
    chapter1Excerpt:
      'Chương 1 — Từ thính phòng tao nhân mặc khách đến thuyền rồng Hương Giang (trích đoạn đọc thử):\n\nKhác với Nhã nhạc cung đình mang tính lễ nghi, Ca Huế là dòng nhạc thính phòng độc đáo kết tinh từ âm nhạc bác học và dân ca Bình Trị Thiên. Trong không gian ấm cúng của đàn tranh, đàn tỳ, đàn nhị, đàn nguyệt và phách tiền, hai hệ thống điệu Bắc (trang trọng, tươi sáng) và điệu Nam (ai oán, sâu lắng như Nam ai, Nam bình) thể hiện trọn vẹn nội tâm người xứ Huế.\n\nKhi chuyển từ phòng trà tĩnh lặng ra thuyền du lịch trên sông Hương, những quy chuẩn nào của Ca Huế cần được giữ gìn?',
    highlights: [
      'Phân tích cấu trúc hai hệ thống điệu Bắc (trang trọng, vui tươi) và điệu Nam (sâu lắng, tự sự).',
      'Truy vết hành trình của Ca Huế từ không gian thính phòng bác học ra sân khấu thuyền rồng sông Hương.',
      'Kèm danh mục làn điệu tiêu biểu để nghe đối chiếu khi quét mã QR tại thư viện.',
    ],
    criticalPrompt:
      'Sự khác biệt giữa thưởng thức Ca Huế thính phòng và Ca Huế phục vụ du lịch đại chúng đặt ra vấn đề gì về chất lượng bảo tồn?',
    interdisciplinaryLens: {
      history: 'Quá trình hình thành Ca Huế từ thế kỷ XVIII–XIX gắn với các tao đàn văn nghệ sĩ đất Thần Kinh.',
      econLaw: 'Quy định quản lý hoạt động biểu diễn nghệ thuật trên sông Hương và chính sách đãi ngộ nghệ nhân.',
      contemporary: 'Đổi mới hình thức trải nghiệm thính phòng để thu hút khán giả trẻ yêu âm nhạc truyền thống.',
    },
    model3dBadge: 'MÔ HÌNH KHÔNG GIAN 3D · CA HUẾ SÔNG HƯƠNG',
    model3dTitle: 'Thuyền Rồng & Không gian Diễn xướng Sông Hương',
    hotspots: [
      {
        name: 'Thuyền Rồng Ca Huế',
        desc: 'Không gian biểu diễn trên mặt nước sông Hương với dàn nhạc ngũ tuyệt (Tranh, Tỳ, Nhị, Nguyệt, Bầu).',
        cam: { pos: [5.8, 3.6, 7.2], target: [0, 1.2, 0] },
      },
      {
        name: 'Mặt nước Hương Giang đêm hội',
        desc: 'Dòng chảy kết nối hai bờ Phú Xuân – Thuận Hóa, tạo độ vang tự nhiên cho làn điệu Nam ai, Nam bình.',
        cam: { pos: [-7, 5.2, 7], target: [0, 0.8, 0] },
      },
    ],
  },
  {
    id: 'langhuong',
    shortName: 'Làng hương Thủy Xuân',
    name: 'Làng hương Thủy Xuân & Đồi Vọng Cảnh',
    category: 'van-hoa',
    categoryLabel: 'Làng nghề · Kinh tế di sản',
    adminAfterMerge: 'Phường Thủy Xuân, Thành phố Huế (vùng di sản lăng tẩm & làng nghề Tây Nam)',
    coords: [16.4335, 107.5612],
    bookTitle: 'Làng nghề thủ công truyền thống Thừa Thiên Huế',
    author: 'Nhiều tác giả',
    publisher: 'NXB Thuận Hóa',
    libCode: 'NTT-HUE-LN07',
    shelfLocation: 'Kệ Kinh tế & Làng nghề · Tầng 1 · Ngăn D2',
    availableCopies: 3,
    totalCopies: 5,
    coverTone: '#8a523e',
    shortDesc:
      'Khám phá nghề làm hương trầm trăm năm ở Thủy Xuân và bài toán giữ nghề trước làn sóng du lịch check-in.',
    chapter1Excerpt:
      'Chương 1 — Mùi hương trầm quế và đôi tay người thợ Thủy Xuân (trích đoạn đọc thử):\n\nNằm dọc con đường Huyền Trân Công Chúa dẫn vào lăng Tự Đức, làng hương Thủy Xuân từng cung cấp hương thơm cho triều đình nhà Nguyễn và người dân khắp vùng. Bí quyết làm nên nén hương sạch không nằm ở phẩm màu rực rỡ bên ngoài mà ở tỷ lệ phối trộn vỏ quế Trà My, thảo quả, đại hồi, hoa hồi và bột trầm hương tự nhiên kết dính bằng nhựa bời lời.\n\nHiện nay, du lịch chụp ảnh với những bó chân hương xòe tròn như hoa mang lại nguồn thu mới, nhưng cũng đặt ra câu hỏi: làm sao để du khách hiểu và mua sản phẩm nghề thực thụ thay vì chỉ chụp ảnh?',
    highlights: [
      'Giải mã công thức phối trộn quế chi, trầm hương, thảo quả tạo nên mùi hương đặc trưng vùng Thủy Xuân.',
      'Phân tích quy trình thủ công từ chọn tre, vót tăm đến nhuộm chân hương đa sắc.',
      'Đặt câu hỏi phản biện về bài toán giữ nghề truyền thống trước làn sóng du lịch check-in.',
    ],
    criticalPrompt:
      'Du lịch chụp ảnh tại làng hương Thủy Xuân đang hỗ trợ hay làm biến đổi giá trị nghề truyền thống của nghệ nhân địa phương?',
    interdisciplinaryLens: {
      history: 'Nghề làm hương trầm truyền thống hình thành hơn 700 năm gắn với vùng gò đồi Tây Nam Huế.',
      econLaw: 'Kinh tế trải nghiệm, bảo vệ thương hiệu làng nghề và xử lý chất thải thuốc nhuộm thân thiện môi trường.',
      contemporary: 'Thiết kế bao bì kể chuyện (storytelling packaging) và gắn QR truy xuất quy trình thủ công.',
    },
    model3dBadge: 'MÔ HÌNH KHÔNG GIAN 3D · LÀNG HƯƠNG THỦY XUÂN',
    model3dTitle: 'Không gian Phơi Hương Đa Sắc Thủy Xuân',
    hotspots: [
      {
        name: 'Các Bó Chân Hương Nhuộm Sắc Tự Nhiên',
        desc: 'Những bó hương xòe tròn như đóa hoa ngũ sắc phơi nắng bên trục đường Huyền Trân Công Chúa.',
        cam: { pos: [0, 4.2, 8.5], target: [0, 1.2, 0] },
      },
      {
        name: 'Xưởng Se Hương Trầm Thủ Công',
        desc: 'Nơi nghệ nhân phối trộn quế chi, trầm hương, thảo quả theo bí quyết truyền đời.',
        cam: { pos: [5.5, 3.5, 5.5], target: [0, 1.2, -1.5] },
      },
    ],
  },
  {
    id: 'duongno',
    shortName: 'Di tích Dương Nỗ',
    name: 'Nhà lưu niệm Bác Hồ tại Dương Nỗ',
    category: 'di-tich',
    categoryLabel: 'Di tích Lịch sử · Văn học',
    adminAfterMerge: 'Phường Dương Nỗ, Thành phố Huế (hợp nhất vùng Phú Dương – Phú Mậu – Phú Thanh)',
    coords: [16.4945, 107.6285],
    bookTitle: 'Búp sen xanh & Di tích lưu niệm Chủ tịch Hồ Chí Minh ở Huế',
    author: 'Sơn Tùng & Bảo tàng Hồ Chí Minh',
    publisher: 'NXB Kim Đồng / Thuận Hóa',
    libCode: 'NTT-HUE-LS08',
    shelfLocation: 'Kệ Lịch sử & Văn học · Tầng 1 · Ngăn A1',
    availableCopies: 6,
    totalCopies: 8,
    coverTone: '#4d6552',
    shortDesc:
      'Ký ức tuổi thơ Nguyễn Sinh Cung ở làng quê Dương Nỗ (1898–1900) qua đối chiếu sử liệu và tác phẩm văn học.',
    chapter1Excerpt:
      'Chương 1 — Lớp học chữ Hán bên bến sông Phổ Lợi (trích đoạn đọc thử):\n\nMùa thu năm 1898, cụ phó bảng Nguyễn Sinh Sắc đưa hai con trai là Nguyễn Sinh Khiêm và Nguyễn Sinh Cung về ngôi nhà tranh ba gian hai chái ở làng Dương Nỗ để mở lớp dạy học. Chính tại đây, cậu bé Cung lần đầu được nghe tiếng chữ Thánh hiền hòa cùng nhịp sống bình dị của nông dân vùng hạ lưu sông Hương – phá Tam Giang.\n\nKhi đọc tiểu thuyết tiểu sử "Búp sen xanh" bên cạnh hồ sơ hiện vật gốc tại Bảo tàng Hồ Chí Minh (mã NTT-HUE-LS08), làm thế nào để phân biệt giữa dữ kiện lịch sử xác thực và chi tiết hư cấu nghệ thuật?',
    highlights: [
      'Tái hiện chân thực không gian làng quê Dương Nỗ giai đoạn 1898–1900 qua tư liệu điền dã công phu.',
      'Kết nối tác phẩm văn học kinh điển với hệ thống hiện vật gốc đang lưu giữ tại di tích.',
      'Phù hợp cho hoạt động đọc đối chiếu giữa tư liệu lịch sử và bút pháp tiểu thuyết tiểu sử.',
    ],
    criticalPrompt:
      'Khi đọc tác phẩm văn học viết về nhân vật lịch sử như "Búp sen xanh", người đọc cần đối chiếu tư liệu gốc thế nào để phân biệt sự kiện lịch sử và hư cấu nghệ thuật?',
    interdisciplinaryLens: {
      history: 'Giai đoạn 1898–1900 của gia đình cụ Nguyễn Sinh Sắc tại làng Dương Nỗ và ảnh hưởng của văn hóa Huế.',
      econLaw: 'Bảo tồn cụm di tích lưu niệm quốc gia đặc biệt gắn với hạ tầng du lịch xanh vùng Phường Dương Nỗ mới.',
      contemporary: 'Phương pháp đọc đối chiếu đa nguồn (triangulation) khi học môn Lịch sử và Ngữ văn.',
    },
    model3dBadge: 'MÔ HÌNH KIẾN TRÚC 3D · DI TÍCH DƯƠNG NỖ',
    model3dTitle: 'Nhà lưu niệm Bác Hồ tại Làng Dương Nỗ',
    hotspots: [
      {
        name: 'Ngôi Nhà Tranh 3 Gian 2 Chái',
        desc: 'Nơi thầy đồ Nguyễn Sinh Sắc mở lớp dạy học và hai anh em Nguyễn Sinh Khiêm – Nguyễn Sinh Cung sinh sống giai đoạn 1898–1900.',
        cam: { pos: [0, 4.0, 9.5], target: [0, 1.4, 0] },
      },
      {
        name: 'Đình làng Dương Nỗ & Bến sông Phổ Lợi',
        desc: 'Không gian văn hóa làng quê ven phá Tam Giang nuôi dưỡng tâm hồn tuổi thơ Chủ tịch Hồ Chí Minh.',
        cam: { pos: [-6, 4.2, 6.5], target: [0, 1.1, 0] },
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
    guidingPrompt: '“Tại sao trong bối cảnh thế kỷ XIX, cụ Nguyễn Trường Tộ lại đặt giáo dục thực học làm trọng tâm của các bản điều trần?”',
  },
  {
    number: '02',
    title: 'Lăng kính đa chiều',
    theoryTag: 'Critical Pedagogy & Bloom · Tư duy liên môn',
    description:
      'Đặt sự kiện, phong tục hay di sản vào bối cảnh liên môn (Giáo dục Kinh tế & Pháp luật, Lịch sử, Địa lý, Đời sống đương đại) để đối chiếu điểm tương đồng, khác biệt và hạn chế cấu trúc.',
    guidingPrompt: '“Dưới góc độ Luật Di sản và kinh tế địa phương, việc chuyển hóa Đại Nội từ di tích tĩnh sang không gian trải nghiệm đêm mang lại cơ hội và rủi ro gì?”',
  },
  {
    number: '03',
    title: 'Kết nối thực tiễn',
    theoryTag: 'Critical Pedagogy of Place · Kiến tạo quan điểm',
    description:
      'Hình thành lập luận độc lập có căn cứ và chuyển hóa nhận thức thành hành động hoặc sản phẩm số (Mindmap, Podcast "Chuyện Cố đô") nhằm bảo tồn, làm mới di sản Huế.',
    guidingPrompt: '“Nếu kể lại câu chuyện Làng hương Thủy Xuân cho bạn bè cùng trang lứa, bạn sẽ chọn góc nhìn nào để lan tỏa giá trị nghề thật?”',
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
