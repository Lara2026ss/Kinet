import type { Metadata, Viewport } from 'next';
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import { ToastProvider } from '@/components/ui/Toast';
import { AuthProvider } from '@/components/auth/AuthContext';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#FFFFFF',
};

export const metadata: Metadata = {
  title: {
    default: 'Kinetic — Entrenamiento, Progreso y Comunidad',
    template: '%s · Kinetic',
  },
  description:
    'Kinetic by ALVRYX: entrenamiento en gimnasio, discos calibrados por lado, mapa de progreso, gimnasios cercanos y grupos reales con videollamada.',
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/kinet-icon.svg', type: 'image/svg+xml' },
    ],
    shortcut: '/kinet-icon.svg',
    apple: '/kinet-icon.svg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-white text-[#18181B] font-sans antialiased selection:bg-[#0070F3] selection:text-white"
      >
        <a href="#main-content" className="skip-to-content-link">
          Saltar al contenido principal
        </a>
        <ToastProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
