import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { ToastProvider } from '@/context/ToastContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { ChessThemeProvider } from '@/context/ChessThemeContext';
import { AppShell } from '@/components/layout/AppShell';

export const metadata = {
  title: 'RPL 2026 — Rifah Championship | Carrom & Chess',
  description: 'Official RPL Carrom and Chess championship for Rifah Chamber Of Commerce And Industry, featuring fixtures, live scores, and standings.',
  openGraph: {
    title: 'RPL 2026 — Rifah Championship | Carrom & Chess',
    description: 'Official RPL Carrom and Chess championship for Rifah Chamber Of Commerce And Industry, featuring fixtures, live scores, and standings.',
    siteName: 'RPL • Rifah Championship',
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary',
    title: 'RPL 2026 — Rifah Championship | Carrom & Chess',
    description: 'Official RPL Carrom and Chess championship for Rifah Chamber Of Commerce And Industry, featuring fixtures, live scores, and standings.',
  },
  icons: {
    icon: '/rifah-icon.png',
    shortcut: '/rifah-icon.png',
    apple: '/rifah-icon.png',
  },
};

export default function RootLayout({ children }) {
  const themeInitScript = `
    (function() {
      try {
        localStorage.removeItem('carrompro-theme');
        var isChess = window.location.pathname.indexOf('/chess') === 0;
        if (isChess) {
          var saved = localStorage.getItem('chess-portal-theme');
          var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
          var theme = saved || (prefersDark ? 'dark' : 'light');
          document.documentElement.classList.add(theme);
          document.documentElement.setAttribute('data-theme', theme);
        } else {
          document.documentElement.classList.remove('dark');
          document.documentElement.classList.add('light');
          document.documentElement.setAttribute('data-theme', 'light');
        }
      } catch (e) {}
    })();
  `;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;600;700;800;900&family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,600;1,700&family=DM+Serif+Display:ital@0;1&family=Inter:wght@300;400;500;600;700;800;900&family=Oswald:wght@500;600;700&family=Outfit:wght@400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,600&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#F4EFE6] dark:bg-[#0B0D0E] text-[#4A4238] dark:text-[#F5F1E8] font-sans flex flex-col min-h-screen antialiased selection:bg-[#E74C3C] selection:text-white transition-colors duration-200">
        <ThemeProvider>
          <ChessThemeProvider>
            <AuthProvider>
              <ToastProvider>
                <AppShell>
                  {children}
                </AppShell>
              </ToastProvider>
            </AuthProvider>
          </ChessThemeProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}


