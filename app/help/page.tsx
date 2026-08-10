'use client';

import React, { useState } from 'react';
import { Header } from '@/components/layout/Header';
import { CircleHelp, ChevronDown, UserPlus, LogIn, MessageSquare, Bookmark, AlertCircle, Key, LifeBuoy } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { StaticPageBreadcrumb, StaticPageHero, StaticPageButton } from '@/components/common/StaticComponents';
import { FAQJsonLd, BreadcrumbJsonLd } from '@/components/common/SEOComponents';

interface FAQItem {
  id: string;
  question: string;
  answer: React.ReactNode;
  answerText: string;
  icon: React.ReactNode;
}

export default function TroGiupPage() {
  const [openId, setOpenId] = useState<string | null>('faq_dang_ky');

  const faqs: FAQItem[] = [
    {
      id: 'faq_dang_ky',
      question: 'Làm thế nào để đăng ký tài khoản mới?',
      icon: <UserPlus className="w-5 h-5 text-blue-600 dark:text-blue-400" />,
      answerText: 'Để tạo tài khoản trên Mẹo Việt: 1. Nhấn nút Đăng ký. 2. Điền Họ tên, Email, Mật khẩu. 3. Nhấn Đăng ký tài khoản.',
      answer: (
        <div className="space-y-2">
          <p>Để tạo tài khoản trên hệ thống Mẹo Việt, bạn chỉ cần thực hiện 3 bước đơn giản sau:</p>
          <ol className="list-decimal pl-5 space-y-1">
            <li>Nhấn vào nút <strong>&quot;Đăng ký&quot;</strong> ở góc phải trên cùng thanh Header (hoặc truy cập trang đăng ký trực tiếp).</li>
            <li>Nhập đầy đủ thông tin cá nhân bao gồm: Họ và tên, Email, Mật khẩu bảo mật và nhập lại mật khẩu xác nhận.</li>
            <li>Nhấn chọn nút <strong>&quot;Đăng ký tài khoản&quot;</strong>. Hệ thống sẽ tự động khởi tạo tài khoản và tự động đăng nhập giúp bạn trải nghiệm ngay lập tức.</li>
          </ol>
        </div>
      )
    },
    {
      id: 'faq_dang_nhap',
      question: 'Cách đăng nhập tài khoản?',
      icon: <LogIn className="w-5 h-5 text-[#2065D1]" />,
      answerText: 'Chọn nút Đăng nhập trên Header, nhập Email và Mật khẩu rồi chọn Đăng nhập ngay.',
      answer: (
        <div className="space-y-2">
          <p>Nếu bạn đã có tài khoản, hãy thực hiện đăng nhập để lưu trữ bài viết và tương tác:</p>
          <ol className="list-decimal pl-5 space-y-1">
            <li>Chọn nút <strong>&quot;Đăng nhập&quot;</strong> trên thanh công cụ Header.</li>
            <li>Điền Email và Mật khẩu bạn đã thiết lập trong quá trình đăng ký.</li>
            <li>Nhấn nút <strong>&quot;Đăng nhập ngay&quot;</strong>. Hệ thống sẽ chuyển hướng bạn về Trang chủ hoặc trang bạn đang xem trước đó.</li>
          </ol>
        </div>
      )
    },
    {
      id: 'faq_binh_luan',
      question: 'Tôi có thể bình luận hoặc đặt câu hỏi dưới các bài viết không?',
      icon: <MessageSquare className="w-5 h-5 text-purple-500" />,
      answerText: 'Bạn có thể nhấn vào biểu tượng Bình luận dưới chân mỗi bài đăng, nhập ý kiến hoặc câu hỏi của mình và nhấn gửi.',
      answer: (
        <p>
          Tất nhiên! Mẹo Việt khuyến khích sự tương tác và trao đổi thông tin lành mạnh giữa các thành viên. Bạn chỉ cần nhấn vào biểu tượng <strong>&quot;Bình luận&quot;</strong> dưới chân mỗi bài đăng, nhập ý kiến hoặc câu hỏi của mình vào ô nhập liệu và nhấn gửi. Bạn cũng có thể phản hồi trực tiếp các bình luận của người khác để tạo nên các luồng thảo luận hữu ích.
        </p>
      )
    },
    {
      id: 'faq_luu_meo',
      question: 'Tính năng "Lưu mẹo" hoạt động như thế nào?',
      icon: <Bookmark className="w-5 h-5 text-amber-500" />,
      answerText: 'Nhấn vào biểu tượng Lưu ở bài đăng. Các bài viết đã lưu sẽ hiển thị trong phần Đã lưu khi bạn đăng nhập.',
      answer: (
        <p>
          Khi gặp những kinh nghiệm hay bài thuốc quý cần lưu trữ để xem lại sau, bạn chỉ cần nhấn vào biểu tượng <strong>&quot;Lưu&quot;</strong> bên góc phải của bài đăng. Các bài viết đã lưu sẽ được đồng bộ và hiển thị đầy đủ trong phần tab <strong>&quot;Đã lưu&quot;</strong> trên thanh điều hướng Left Sidebar khi bạn đăng nhập tài khoản.
        </p>
      )
    },
    {
      id: 'faq_bao_cao',
      question: 'Làm sao để tôi báo cáo một bài viết có nội dung sai lệch hoặc vi phạm?',
      icon: <AlertCircle className="w-5 h-5 text-red-500" />,
      answerText: 'Nhấn Ẩn bài hoặc gửi phản hồi tới report@meodangian.vn để ban quản trị kiểm tra và gỡ bỏ trong 24h.',
      answer: (
        <p>
          Nếu phát hiện bài viết chứa thông tin y học sai lệch nguy hiểm, ngôn từ phản cảm hoặc mang mục đích quảng cáo rác, bạn có thể nhấn vào nút <strong>&quot;Ẩn bài&quot;</strong> để ẩn khỏi bảng tin cá nhân. Đồng thời, bạn có thể gửi phản hồi trực tiếp tới hòm thư <em>report@meodangian.vn</em> kèm theo tiêu đề hoặc tên tác giả để ban quản trị tiến hành khóa hoặc gỡ bỏ bài đăng vi phạm trong vòng 24 giờ.
        </p>
      )
    },
    {
      id: 'faq_quen_mat_khau',
      question: 'Tôi bị quên mật khẩu đăng nhập thì phải làm sao?',
      icon: <Key className="w-5 h-5 text-pink-500" />,
      answerText: 'Gửi email từ địa chỉ đăng ký tới support@meodangian.vn để được hỗ trợ cấp lại mật khẩu tạm thời.',
      answer: (
        <div className="space-y-2">
          <p>Đừng lo lắng, tính năng khôi phục mật khẩu tự động đang được cập nhật hoàn thiện. Hiện tại nếu bạn quên mật khẩu:</p>
          <p className="bg-neutral-50 dark:bg-neutral-800 p-3 rounded-xl border border-neutral-100 dark:border-neutral-700/50 text-xs italic">
            Vui lòng gửi email từ địa chỉ email đăng ký tài khoản của bạn tới bộ phận hỗ trợ kỹ thuật: <strong>support@meodangian.vn</strong>. Chúng tôi sẽ tiến hành xác minh và cấp lại mật khẩu tạm thời cho bạn trong vòng tối đa 12 giờ làm việc.
          </p>
        </div>
      )
    }
  ];

  const toggleOpen = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-[#F4F6F8] dark:bg-[#161C24] text-[#212B36] dark:text-[#F4F6F8] transition-colors duration-200 flex flex-col">
      <FAQJsonLd faqs={faqs.map(f => ({ question: f.question, answerText: f.answerText }))} />
      <BreadcrumbJsonLd
        items={[
          { name: 'Trang chủ', url: 'https://meoviet.vn' },
          { name: 'Trung tâm trợ giúp', url: 'https://meoviet.vn/help' },
        ]}
      />

      <Header />

      <main className="flex-1 py-8 md:py-12 px-4 md:px-8 max-w-4xl mx-auto w-full" id="main-content">
        <StaticPageBreadcrumb currentTitle="Trung tâm trợ giúp" />

        <StaticPageHero
          title="Trung tâm trợ giúp & FAQ"
          description="Tìm kiếm câu trả lời nhanh chóng cho các thắc mắc thường gặp trong quá trình đồng hành cùng cộng đồng Mẹo Việt."
          icon={<CircleHelp className="w-10 h-10" />}
          gradientClass="bg-gradient-to-r from-teal-500 to-emerald-600 dark:from-teal-600 dark:to-emerald-700"
        />

        {/* FAQs Accordion Container */}
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white dark:bg-[#212B36] rounded-2xl border border-gray-100 dark:border-gray-800/80 shadow-xs overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggleOpen(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between p-5 text-left font-sans font-bold text-sm md:text-base cursor-pointer hover:bg-gray-50/50 dark:hover:bg-neutral-800/30 transition-colors duration-200"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="shrink-0 p-1.5 bg-gray-50 dark:bg-neutral-800/60 rounded-lg">
                      {faq.icon}
                    </span>
                    <span className="text-neutral-800 dark:text-neutral-100">{faq.question}</span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 dark:text-gray-500 transition-transform duration-300 shrink-0 ${
                      isOpen ? 'rotate-180 text-blue-600 dark:text-blue-400' : ''
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-5 pb-5 pt-1 border-t border-gray-50 dark:border-gray-800/50 text-xs md:text-sm text-gray-600 dark:text-gray-300 font-sans leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Support Section */}
        <div className="mt-8 bg-white dark:bg-[#212B36] rounded-3xl border border-gray-100 dark:border-gray-800/80 p-6 md:p-8 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-left">
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-2xl shrink-0">
              <LifeBuoy className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-sans font-extrabold text-sm md:text-base text-[#212B36] dark:text-white">Bạn vẫn còn thắc mắc khác?</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-sans">
                Vui lòng gửi yêu cầu hỗ trợ trực tiếp. Đội ngũ kỹ thuật viên của chúng tôi luôn sẵn sàng hỗ trợ bạn 24/7.
              </p>
            </div>
          </div>
          <StaticPageButton href="mailto:support@meodangian.vn" variant="primary">
            Gửi yêu cầu hỗ trợ
          </StaticPageButton>
        </div>
      </main>

      <footer className="py-6 border-t border-gray-200/50 dark:border-gray-800/80 bg-white dark:bg-[#1C252E] mt-auto text-center text-xs font-sans text-gray-500">
        <p>© 2026 Mẹo Việt.</p>
      </footer>
    </div>
  );
}
