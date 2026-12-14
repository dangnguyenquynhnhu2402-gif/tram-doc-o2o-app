import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { FIGMA_GENTLE } from '../utils/figmaMotion';

interface FeedbackSectionProps {
  onNotify?: (msg: string) => void;
}

export function FeedbackSection({ onNotify }: FeedbackSectionProps) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [rating, setRating] = useState('5');
  const [experience, setExperience] = useState('');
  const [useful, setUseful] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedName, setSubmittedName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setErrorMsg('');
    setSubmitting(true);

    try {
      const resp = await fetch('/gui-feedback', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          role,
          rating,
          experience,
          useful,
          message: message.trim(),
        }),
      });

      const raw = await resp.text();
      let data: { error?: string } = {};
      try {
        data = JSON.parse(raw) as { error?: string };
      } catch {
        // non-json response fallback
      }

      if (!resp.ok) {
        setErrorMsg(data.error || 'Chưa thể gửi phản hồi lúc này. Vui lòng thử lại.');
        return;
      }

      const savedName = name.trim();
      setSubmittedName(savedName);
      setName('');
      setRole('');
      setRating('5');
      setExperience('');
      setUseful('');
      setMessage('');
      onNotify?.('Đã ghi nhận phản hồi của bạn gửi về Trạm Đọc O2O!');
    } catch {
      setErrorMsg('Lỗi kết nối mạng khi gửi phản hồi. Vui lòng thử lại.');
    } finally {
      setSubmitting(false);
    }
  };

  const hasSubmitted = Boolean(submittedName);

  return (
    <section
      id="gui-feedback"
      aria-labelledby="feedback-heading"
      className="mx-auto max-w-[1200px] border-t border-[#8B5E34]/15 px-5 py-12 lg:px-7 lg:py-16"
    >
      <div className="mx-auto flex max-w-[920px] flex-col items-center justify-center gap-6 md:flex-row md:items-center md:gap-10">
        <motion.div
          initial={{ opacity: 0.9, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={FIGMA_GENTLE}
          className="flex w-full max-w-[340px] shrink-0 flex-col items-center rounded-[14px] border border-[#d9d3c7] bg-[#faf8f2] p-4 shadow-[0_5px_20px_rgba(25,42,60,0.07)]"
        >
          <img
            src="/assets/aistudio/image_68e79050.png"
            alt="Cò NTT mời bạn gửi phản hồi cho Trạm Đọc O2O"
            className={hasSubmitted ? 'hidden' : 'block h-auto w-full'}
          />
          <img
            src="/assets/aistudio/image_6fdb959a.png"
            alt="Cò NTT giơ ngón cái cảm ơn phản hồi của bạn"
            className={hasSubmitted ? 'block h-auto w-full' : 'hidden'}
          />
          <p className="mt-3 mb-0 text-center text-[13px] font-semibold leading-[1.5] text-[#263e59]">
            {hasSubmitted
              ? 'Cò NTT thả like cảm ơn phản hồi của bạn!'
              : 'Cò NTT đang lắng nghe ý kiến đóng góp của bạn!'}
          </p>
        </motion.div>

        <motion.form
          action="/gui-feedback"
          method="POST"
          onSubmit={handleSubmit}
          initial={{ opacity: 0.9, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={FIGMA_GENTLE}
          className="my-2 flex w-full max-w-[460px] flex-col gap-[11px] rounded-[14px] border border-[#d9d3c7] bg-[#faf8f2] p-[26px] text-[#24364b] shadow-[0_5px_20px_rgba(25,42,60,0.07)]"
        >
          <h3
            id="feedback-heading"
            className="m-0 text-center text-[21px] font-bold tracking-[2px] text-[#263e59]"
          >
            GỬI PHẢN HỒI
          </h3>

          <p className="m-0 mb-[10px] text-center text-[13px] leading-[1.6] text-[#77766f]">
            Mỗi ý kiến của bạn là cơ sở để Trạm Đọc O2O hoàn thiện trải nghiệm đọc và khám phá văn hóa Huế.
          </p>

          {submittedName && (
            <div
              role="status"
              className="flex items-start gap-2 rounded-[7px] border border-[#8c7654]/35 bg-white px-3 py-2.5 text-[13px] text-[#263e59]"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803d]" />
            <span>
              Cảm ơn <strong>{submittedName}</strong>! Phản hồi của bạn đã được lưu lại thành công.
            </span>
          </div>
        )}

        {errorMsg && (
          <div
            role="alert"
            className="rounded-[7px] border border-[#8D2315]/30 bg-[#FDF2F0] px-3 py-2 text-[13px] text-[#8D2315]"
          >
            {errorMsg}
          </div>
        )}

        <label htmlFor="name" className="mt-[5px] text-[14px] font-semibold text-[#24364b]">
          Tên của bạn
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nhập tên của bạn"
          required
          className="w-full rounded-[7px] border border-[#d5d2ca] bg-white p-[11px] text-[14px] text-[#29394a] outline-none focus:border-[#8c7654]"
        />

        <label htmlFor="role" className="mt-[5px] text-[14px] font-semibold text-[#24364b]">
          Bạn là
        </label>
        <select
          id="role"
          name="role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          required
          className="w-full rounded-[7px] border border-[#d5d2ca] bg-white p-[11px] text-[14px] text-[#29394a] outline-none focus:border-[#8c7654]"
        >
          <option value="">-- Chọn đối tượng --</option>
          <option value="student">Học sinh</option>
          <option value="teacher">Giáo viên</option>
          <option value="other">Đối tượng khác</option>
        </select>

        <label htmlFor="rating" className="mt-[5px] text-[14px] font-semibold text-[#24364b]">
          Mức độ hài lòng với website
        </label>
        <select
          id="rating"
          name="rating"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
          required
          className="w-full rounded-[7px] border border-[#d5d2ca] bg-white p-[11px] text-[14px] text-[#29394a] outline-none focus:border-[#8c7654]"
        >
          <option value="5">5 - Rất hài lòng</option>
          <option value="4">4 - Hài lòng</option>
          <option value="3">3 - Bình thường</option>
          <option value="2">2 - Chưa hài lòng</option>
          <option value="1">1 - Không hài lòng</option>
        </select>

        <label htmlFor="experience" className="mt-[5px] text-[14px] font-semibold text-[#24364b]">
          Bạn đánh giá thế nào về trải nghiệm sử dụng?
        </label>
        <select
          id="experience"
          name="experience"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          required
          className="w-full rounded-[7px] border border-[#d5d2ca] bg-white p-[11px] text-[14px] text-[#29394a] outline-none focus:border-[#8c7654]"
        >
          <option value="">-- Chọn đánh giá --</option>
          <option value="easy">Dễ sử dụng, dễ tìm kiếm tài liệu</option>
          <option value="useful">Nội dung hữu ích, thiết thực</option>
          <option value="interesting">Giao diện hấp dẫn, dễ tiếp cận</option>
          <option value="difficult">Còn khó khăn khi sử dụng</option>
        </select>

        <label htmlFor="useful" className="mt-[5px] text-[14px] font-semibold text-[#24364b]">
          Phần nội dung bạn thấy hữu ích nhất
        </label>
        <select
          id="useful"
          name="useful"
          value={useful}
          onChange={(e) => setUseful(e.target.value)}
          className="w-full rounded-[7px] border border-[#d5d2ca] bg-white p-[11px] text-[14px] text-[#29394a] outline-none focus:border-[#8c7654]"
        >
          <option value="">-- Chọn nội dung --</option>
          <option value="tram-doc">Trạm Đọc - Khám phá tài liệu</option>
          <option value="tram-ngam">Trạm Ngẫm - Đọc và phản biện</option>
          <option value="tram-hanh">Trạm Hành - Sáng tạo sản phẩm</option>
          <option value="publications">Bộ ấn phẩm về văn hóa Huế</option>
        </select>

        <label htmlFor="message" className="mt-[5px] text-[14px] font-semibold text-[#24364b]">
          Ý kiến đóng góp của bạn
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Bạn mong muốn website cải thiện hoặc bổ sung điều gì?"
          required
          className="w-full resize-y rounded-[7px] border border-[#d5d2ca] bg-white p-[11px] text-[14px] text-[#29394a] outline-none focus:border-[#8c7654]"
        />

        <button
          type="submit"
          disabled={submitting}
          className="mt-[8px] cursor-pointer rounded-[7px] border-0 bg-[#293f59] p-[12px] text-[14px] font-bold text-white transition-colors duration-200 hover:bg-[#8b7655] disabled:opacity-60"
        >
          {submitting ? 'Đang gửi phản hồi...' : 'Gửi phản hồi →'}
        </button>

        <p className="mb-0 text-center text-[12px] text-[#8b7655]">
          Cảm ơn bạn đã đồng hành cùng Trạm Đọc O2O!
        </p>
        </motion.form>
      </div>
    </section>
  );
}
