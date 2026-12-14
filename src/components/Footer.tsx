import { Mail, Share2 } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-[#FFD99B]/20 bg-[#0E2430] px-5 py-10 text-[#EAE2CF] lg:px-7">
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2.5 font-serif text-base font-semibold text-[#FFD99B]">
            <img
              src="/assets/aistudio/download_9fce78f0.webp"
              alt="Logo Trạm Đọc O2O"
              className="h-8 w-8 rounded-full border border-[#FFD99B]/50 object-cover"
            />
            <span>Thư viện mở NTT — Chạm vào Huế</span>
          </div>
          <p className="mt-1 text-xs text-[#B6C2BC]">
            Mô hình Thư viện kết nối Thực – Ảo (O2O) và Đọc phản biện (Critical Reading)
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#EAE2CF]">
            <a
              href="mailto:khoahockithuat222@gmail.com"
              className="inline-flex items-center gap-1.5 hover:text-[#FFD99B] hover:underline underline-offset-4"
            >
              <Mail className="h-3.5 w-3.5 text-[#FFD99B]" />
              <span>Email: khoahockithuat222@gmail.com</span>
            </a>
            <a
              href="https://www.facebook.com/share/1KQfL5jjbR/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#FFD99B] hover:underline underline-offset-4"
            >
              <Share2 className="h-3.5 w-3.5 text-[#FFD99B]" />
              <span>Facebook: Trạm đọc O2O</span>
            </a>
          </div>
        </div>
        <div className="text-xs text-[#B6C2BC] sm:text-right">
          <div>Trường THPT Nguyễn Trường Tộ · Thành phố Huế</div>
          <div className="mt-0.5">
            Dự án KHKT 2026–2027 · Nguyễn Quỳnh Anh (10A9) &amp; Đặng Nguyễn Quỳnh Như (10A4)
          </div>
        </div>
      </div>
    </footer>
  );
}
