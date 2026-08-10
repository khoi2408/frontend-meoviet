'use client';

import React from 'react';
import { Header } from '@/components/layout/Header';
import { FileText } from 'lucide-react';
import { motion } from 'motion/react';
import { StaticPageBreadcrumb, StaticPageHero } from '@/components/common/StaticComponents';
import { BreadcrumbJsonLd } from '@/components/common/SEOComponents';

export default function DieuKhoanPage() {
  return (
    <div className="min-h-screen bg-[#F4F6F8] dark:bg-[#161C24] text-[#212B36] dark:text-[#F4F6F8] transition-colors duration-200 flex flex-col">
      <BreadcrumbJsonLd
        items={[
          { name: 'Trang chủ', url: 'https://meoviet.vn' },
          { name: 'Điều khoản dịch vụ', url: 'https://meoviet.vn/terms' },
        ]}
      />
      <Header />

      <main className="flex-1 py-8 md:py-12 px-4 md:px-8 max-w-4xl mx-auto w-full" id="main-content">
        <StaticPageBreadcrumb currentTitle="Điều khoản dịch vụ" />

        <StaticPageHero
          title="Điều khoản dịch vụ"
          description="Quy định sử dụng, chuẩn mực cộng đồng và trách nhiệm bảo vệ không gian chia sẻ hữu ích, lành mạnh."
          icon={<FileText className="w-10 h-10" />}
          gradientClass="bg-gradient-to-r from-amber-500 to-orange-600 dark:from-amber-600 dark:to-orange-700"
        />

        {/* Content Card */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="bg-white dark:bg-[#212B36] rounded-3xl border border-gray-100 dark:border-gray-800/80 p-6 md:p-10 shadow-xs"
        >
          <div className="prose prose-neutral dark:prose-invert max-w-none font-sans text-sm md:text-base leading-relaxed text-gray-700 dark:text-gray-300 gap-8 flex flex-col">
            
            {/* Section 1 */}
            <div>
              <h2 className="text-xl font-sans font-extrabold text-[#212B36] dark:text-white mb-3 flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 text-xs font-bold font-mono">1</span>
                Điều kiện sử dụng
              </h2>
              <p>
                Khi truy cập và sử dụng website <strong>Mẹo Việt</strong>, bạn đồng ý tuân thủ tuyệt đối các quy định và điều khoản này. Nếu bạn không đồng ý với bất kỳ phần nào của các điều khoản, vui lòng ngừng sử dụng dịch vụ của chúng tôi. Chúng tôi giữ quyền cập nhật và thay đổi nội dung điều khoản bất kỳ lúc nào mà không cần báo trước.
              </p>
            </div>

            {/* Section 2 */}
            <div>
              <h2 className="text-xl font-sans font-extrabold text-[#212B36] dark:text-white mb-3 flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 text-xs font-bold font-mono">2</span>
                Quy định cộng đồng & Đóng góp nội dung
              </h2>
              <p className="mb-2">
                Mẹo Việt là cộng đồng mở nơi mọi người chia sẻ các kinh nghiệm, bài thuốc nam, mẹo vặt hữu ích cuộc sống. Để duy trì một không gian an toàn:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li><strong>Tính chân thực:</strong> Các bài thuốc, kinh nghiệm nên có nguồn gốc rõ ràng, đã qua trải nghiệm thực tế hoặc được chứng thực bởi tri thức dân gian hữu ích.</li>
                <li><strong>Ngôn từ lịch sự:</strong> Không sử dụng từ ngữ thô tục, công kích cá nhân, xúc phạm các thành viên khác trong bình luận và bài viết.</li>
                <li><strong>Bản quyền:</strong> Bạn cam kết chịu trách nhiệm về bản quyền đối với hình ảnh, video và văn bản do bạn đăng tải lên hệ thống.</li>
              </ul>
            </div>

            {/* Section 3 */}
            <div>
              <h2 className="text-xl font-sans font-extrabold text-[#212B36] dark:text-white mb-3 flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 text-xs font-bold font-mono">3</span>
                Nội dung bị nghiêm cấm
              </h2>
              <p className="mb-2 text-red-600 dark:text-red-400 font-medium">
                Chúng tôi nghiêm cấm đăng tải bất kỳ nội dung nào thuộc các danh mục sau:
              </p>
              <ul className="list-disc pl-5 space-y-1.5 border-l-2 border-red-200 dark:border-red-900/50 pl-4 py-1">
                <li>Thông tin sai lệch về y tế, các bài thuốc nguy hại đến tính mạng con người chưa qua kiểm chứng khoa học.</li>
                <li>Nội dung mang tính chất quảng cáo rác, spam, lừa đảo, đa cấp hoặc đường link có chứa mã độc.</li>
                <li>Nội dung bạo lực, khiêu dâm, vi phạm thuần phong mỹ tục Việt Nam hoặc vi phạm pháp luật nước Cộng hòa Xã hội Chủ nghĩa Việt Nam.</li>
              </ul>
            </div>

            {/* Section 4 */}
            <div>
              <h2 className="text-xl font-sans font-extrabold text-[#212B36] dark:text-white mb-3 flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 text-xs font-bold font-mono">4</span>
                Quyền và Trách nhiệm của nền tảng
              </h2>
              <p>
                Ban quản trị Mẹo Việt có toàn quyền kiểm duyệt, phê duyệt, chỉnh sửa hoặc xóa bất kỳ bài đăng nào mà chúng tôi cho rằng vi phạm quy tắc cộng đồng hoặc có dấu hiệu báo cáo vi phạm từ nhiều người dùng khác. Chúng tôi không đảm bảo tính hiệu quả tuyệt đối 100% của mọi mẹo Việt đăng tải bởi thành viên, do thể trạng và điều kiện áp dụng của mỗi người là khác nhau.
              </p>
            </div>

            {/* Section 5 */}
            <div>
              <h2 className="text-xl font-sans font-extrabold text-[#212B36] dark:text-white mb-3 flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 text-xs font-bold font-mono">5</span>
                Báo cáo vi phạm & Giải quyết tranh chấp
              </h2>
              <p>
                Nếu bạn phát hiện bất kỳ bài đăng nào có nội dung sai lệch nguy hiểm, vi phạm bản quyền hoặc spam, vui lòng sử dụng tính năng &quot;Báo cáo&quot; tích hợp sẵn hoặc liên hệ trực tiếp với ban quản trị. Chúng tôi sẽ tiến hành xác minh trong vòng 24 giờ và thực hiện các biện pháp xử lý thích hợp bao gồm khóa bài viết và cảnh cáo tác giả.
              </p>
            </div>

            {/* Section 6 */}
            <div>
              <h2 className="text-xl font-sans font-extrabold text-[#212B36] dark:text-white mb-3 flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 text-xs font-bold font-mono">6</span>
                Chấm dứt tài khoản
              </h2>
              <p>
                Đối với những thành viên cố tình vi phạm nghiêm trọng quy định cộng đồng nhiều lần (ví dụ: liên tục spam link quảng cáo hoặc xúc phạm thô tục thành viên khác), chúng tôi có quyền đình chỉ vĩnh viễn quyền truy cập tài khoản và xóa bỏ toàn bộ nội dung đóng góp của tài khoản đó mà không cần thông báo trước.
              </p>
            </div>

            {/* Section 7 */}
            <div>
              <h2 className="text-xl font-sans font-extrabold text-[#212B36] dark:text-white mb-3 flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 text-xs font-bold font-mono">7</span>
                Giới hạn trách nhiệm
              </h2>
              <p className="italic text-gray-500 dark:text-gray-400">
                Lưu ý quan trọng: Các mẹo Việt, bài thuốc y học cổ truyền được chia sẻ trên website chỉ mang tính chất tham khảo học tập và trao đổi kinh nghiệm. Bạn không nên tự ý áp dụng thay thế cho các chỉ định, chẩn đoán hay điều trị y khoa từ bác sĩ chuyên khoa hoặc cơ sở y tế uy tín. Chúng tôi hoàn toàn miễn trừ trách nhiệm pháp lý đối với bất kỳ rủi ro hay hậu quả nào phát sinh trực tiếp hoặc gián tiếp từ việc áp dụng các mẹo chia sẻ trên nền tảng.
              </p>
            </div>

          </div>
        </motion.div>
      </main>

      <footer className="py-6 border-t border-gray-200/50 dark:border-gray-800/80 bg-white dark:bg-[#1C252E] mt-auto text-center text-xs font-sans text-gray-500">
        <p>© 2026 Mẹo Việt.</p>
      </footer>
    </div>
  );
}
