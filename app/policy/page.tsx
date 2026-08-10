'use client';

import React from 'react';
import { Header } from '@/components/layout/Header';
import { ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';
import { motion } from 'motion/react';
import { StaticPageBreadcrumb, StaticPageHero } from '@/components/common/StaticComponents';
import { BreadcrumbJsonLd } from '@/components/common/SEOComponents';

export default function ChinhSachPage() {
  return (
    <div className="min-h-screen bg-[#F4F6F8] dark:bg-[#161C24] text-[#212B36] dark:text-[#F4F6F8] transition-colors duration-200 flex flex-col">
      <BreadcrumbJsonLd
        items={[
          { name: 'Trang chủ', url: 'https://meoviet.vn' },
          { name: 'Chính sách bảo mật', url: 'https://meoviet.vn/policy' },
        ]}
      />
      <Header />

      <main className="flex-1 py-8 md:py-12 px-4 md:px-8 max-w-4xl mx-auto w-full" id="main-content">
        <StaticPageBreadcrumb currentTitle="Chính sách bảo mật" />

        <StaticPageHero
          title="Chính sách bảo mật"
          description="Chúng tôi cam kết bảo vệ thông tin cá nhân và quyền riêng tư của bạn khi chia sẻ kinh nghiệm trên nền tảng Mẹo Việt."
          icon={<ShieldCheck className="w-10 h-10" />}
          gradientClass="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-700 dark:to-indigo-800"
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
                <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold font-mono">1</span>
                Giới thiệu
              </h2>
              <p>
                Chào mừng bạn đến với <strong>Mẹo Việt</strong>. Chúng tôi tôn trọng quyền riêng tư của bạn và muốn bảo vệ thông tin cá nhân của bạn. Chính sách bảo mật này giải thích cách chúng tôi thu thập, sử dụng và (trong một số điều kiện nhất định) tiết lộ thông tin cá nhân của bạn khi bạn sử dụng nền tảng của chúng tôi.
              </p>
            </div>

            {/* Section 2 */}
            <div>
              <h2 className="text-xl font-sans font-extrabold text-[#212B36] dark:text-white mb-3 flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold font-mono">2</span>
                Thu thập thông tin
              </h2>
              <p className="mb-2">
                Chúng tôi thu thập các loại thông tin sau để cung cấp và cải thiện dịch vụ của mình:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li><strong>Thông tin tài khoản:</strong> Tên, email, ảnh đại diện và mật khẩu khi bạn đăng ký tài khoản.</li>
                <li><strong>Nội dung đóng góp:</strong> Các mẹo Việt, bài đăng, hình ảnh, video và bình luận bạn tải lên hệ thống.</li>
                <li><strong>Dữ liệu hoạt động:</strong> Thông tin về các tương tác của bạn như thích, không thích, lưu bài viết và chia sẻ kinh nghiệm.</li>
              </ul>
            </div>

            {/* Section 3 */}
            <div>
              <h2 className="text-xl font-sans font-extrabold text-[#212B36] dark:text-white mb-3 flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold font-mono">3</span>
                Mục đích sử dụng
              </h2>
              <p className="mb-2">
                Dữ liệu thu thập được sử dụng cho các mục đích chính bao gồm:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>Cá nhân hóa trải nghiệm đọc và tương tác của bạn trên nền tảng.</li>
                <li>Hiển thị bài viết, tính toán xu hướng nổi bật dựa trên số lượt tương tác.</li>
                <li>Gửi thông báo quan trọng về tài khoản và các hoạt động cộng đồng liên quan.</li>
                <li>Bảo mật hệ thống, phát hiện và ngăn chặn các hành vi gian lận hoặc vi phạm chuẩn mực cộng đồng.</li>
              </ul>
            </div>

            {/* Section 4 */}
            <div>
              <h2 className="text-xl font-sans font-extrabold text-[#212B36] dark:text-white mb-3 flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold font-mono">4</span>
                Bảo mật thông tin
              </h2>
              <p>
                Mẹo Việt áp dụng các biện pháp bảo mật nghiêm ngặt để đảm bảo an toàn cho dữ liệu cá nhân của người dùng. Mật khẩu của bạn được mã hóa an toàn. Chúng tôi khuyên bạn không nên chia sẻ mật khẩu tài khoản của mình với bất kỳ ai để phòng tránh rủi ro mất mát thông tin.
              </p>
            </div>

            {/* Section 5 */}
            <div>
              <h2 className="text-xl font-sans font-extrabold text-[#212B36] dark:text-white mb-3 flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold font-mono">5</span>
                Chia sẻ dữ liệu
              </h2>
              <p>
                Chúng tôi tuyệt đối không bán, trao đổi hoặc cho bên thứ ba thuê thông tin nhận dạng cá nhân của bạn. Thông tin có thể được chia sẻ trong trường hợp có yêu cầu chính thức từ cơ quan pháp luật có thẩm quyền nhằm bảo vệ quyền lợi hợp pháp của nền tảng và cộng đồng.
              </p>
            </div>

            {/* Section 6 */}
            <div>
              <h2 className="text-xl font-sans font-extrabold text-[#212B36] dark:text-white mb-3 flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-xs font-bold font-mono">6</span>
                Quyền lợi của người dùng
              </h2>
              <p>
                Bạn có toàn quyền truy cập, chỉnh sửa thông tin cá nhân bất cứ lúc nào trong trang quản lý tài khoản. Nếu bạn muốn xóa hoàn toàn tài khoản của mình khỏi hệ thống Mẹo Việt, vui lòng liên hệ trực tiếp với bộ phận hỗ trợ của chúng tôi để được trợ giúp nhanh nhất.
              </p>
            </div>

            {/* Section 7 */}
            <div className="border-t border-gray-100 dark:border-gray-800 pt-6 mt-2">
              <h2 className="text-xl font-sans font-extrabold text-[#212B36] dark:text-white mb-4 flex items-center gap-2">
                Liên hệ với chúng tôi
              </h2>
              <p className="mb-4">
                Nếu bạn có bất kỳ câu hỏi nào về Chính sách bảo mật này hoặc các hoạt động bảo vệ quyền riêng tư của Mẹo Việt, vui lòng liên hệ:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-sans text-gray-600 dark:text-gray-400">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-blue-600" />
                  <span>support@meoviet.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-blue-600" />
                  <span>+84 987 654 321</span>
                </div>
                <div className="flex items-center gap-3 sm:col-span-2">
                  <MapPin className="w-5 h-5 text-blue-600 shrink-0" />
                  <span>Phan Văn Hân, Phường 17, Quận Bình Thạnh, Thành phố Hồ Chí Minh</span>
                </div>
              </div>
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
