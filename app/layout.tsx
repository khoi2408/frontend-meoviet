import type { Metadata, Viewport } from 'next';
import './globals.css'; // Global styles
import { ThemeProvider } from '@/components/ui/ThemeProvider';
import { QueryProvider } from '@/components/providers/QueryProvider';
import { AppInitializer } from '@/components/providers/AppInitializer';
import { NotificationProvider } from '@/components/providers/NotificationProvider';
import { WebSiteJsonLd } from '@/components/common/SEOComponents';

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://meoviet.vn';

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'Mẹo Việt | Mẹo nhỏ, niềm vui to 🐾',
    template: '%s | Mẹo Việt',
  },
  description: 'Nền tảng chia sẻ mẹo Việt Nam hữu ích về nấu ăn, sức khỏe, gia đình, tâm linh và nhiều hơn thế nữa.',
  keywords: ['mẹo hay', 'mẹo vặt', 'kinh nghiệm nấu ăn', 'sức khỏe gia đình', 'mẹo tâm linh', 'mẹo việt'],
  authors: [{ name: 'Mẹo Việt' }],
  creator: 'Mẹo Việt',
  publisher: 'Mẹo Việt',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    url: baseUrl,
    title: 'Mẹo Việt | Mẹo nhỏ, niềm vui to 🐾',
    description: 'Nền tảng chia sẻ mẹo Việt Nam hữu ích về nấu ăn, sức khỏe, gia đình, tâm linh và nhiều hơn thế nữa.',
    siteName: 'Mẹo Việt',
    images: [
      {
        url: '/icon.svg',
        width: 512,
        height: 512,
        alt: 'Logo Mẹo Việt',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'Mẹo Việt | Mẹo nhỏ, niềm vui to 🐾',
    description: 'Nền tảng chia sẻ mẹo Việt Nam hữu ích về nấu ăn, sức khỏe, gia đình, tâm linh và nhiều hơn thế nữa.',
    images: ['/icon.svg'],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
};

export const viewport: Viewport = {
  themeColor: '#FF8A00',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" suppressHydrationWarning className="scroll-smooth">
      <head>
        <WebSiteJsonLd />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  if (typeof window !== 'undefined') {
                    // Window patch properties
                    var props = ['fetch', 'Headers', 'Request', 'Response'];
                    props.forEach(function(prop) {
                      var currentVal = window[prop];
                      Object.defineProperty(window, prop, {
                        get: function() {
                          return currentVal;
                        },
                        set: function(val) {
                          currentVal = val;
                        },
                        configurable: true,
                        enumerable: true
                      });
                    });

                    // Theme detection
                    var savedTheme = localStorage.getItem('theme') || 'orange';
                    document.documentElement.classList.remove('theme-orange', 'theme-blue', 'theme-black', 'dark');
                    document.documentElement.classList.add('theme-' + savedTheme);
                    document.documentElement.setAttribute('data-theme', savedTheme);
                    if (savedTheme === 'black') {
                      document.documentElement.classList.add('dark');
                    }

                    // Mutation observer for bis_skin_checked to prevent hydration mismatch from browser extensions
                    if (typeof MutationObserver !== 'undefined') {
                      var observer = new MutationObserver(function(mutations) {
                        for (var i = 0; i < mutations.length; i++) {
                          var mutation = mutations[i];
                          if (mutation.type === 'attributes' && mutation.attributeName === 'bis_skin_checked') {
                            mutation.target.removeAttribute('bis_skin_checked');
                          }
                        }
                      });
                      observer.observe(document.documentElement, {
                        attributes: true,
                        subtree: true,
                        attributeFilter: ['bis_skin_checked']
                      });
                    }
                  }
                } catch (e) {
                  console.warn('Could not initialize layout scripts:', e);
                }
              })();
            `
          }}
        />
      </head>
      <body suppressHydrationWarning className="bg-[#F4F6F8] dark:bg-[#161C24] transition-colors duration-200">
        <QueryProvider>
          <ThemeProvider>
            <AppInitializer>
              <NotificationProvider>
                {children}
              </NotificationProvider>
            </AppInitializer>
          </ThemeProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
