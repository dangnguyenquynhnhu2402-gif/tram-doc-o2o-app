export function Footer() {
  return (
    <footer className="border-t border-[#FFD99B]/20 bg-[#0E2430] px-5 py-10 text-[#EAE2CF] lg:px-7">
      <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="font-serif text-base font-semibold text-[#FFD99B]">
            Thư viện mở NTT — Chạm vào Huế
          </div>
          <p className="mt-1 text-xs text-[#B6C2BC]">
            Mô hình Thư viện kết nối Thực – Ảo (O2O) và Đọc phản biện (Critical Reading)
          </p>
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
