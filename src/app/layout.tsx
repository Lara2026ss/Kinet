import type { Metadata } from 'next';
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import { ToastProvider } from '@/components/ui/Toast';
import { AuthProvider } from '@/components/auth/AuthContext';
import { DualCursor } from '@/components/interaction/DualCursor';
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

export const metadata: Metadata = {
  title: 'NEXORA — Arquitectura de Software por Alvryx',
  description:
    'Ecosistema digital de ingeniería por Alvryx Systems: aplicaciones de escritorio nativas, simuladores físicos, microservicios en nube y distribución con verificación SHA-256.',
  manifest: '/manifest.json',
  icons: {
    icon: [
      { url: '/brand/nexora-favicon-16.svg', sizes: '16x16', type: 'image/svg+xml' },
      { url: '/brand/nexora-favicon-32.svg', sizes: '32x32', type: 'image/svg+xml' },
    ],
    apple: '/brand/nexora-app-icon-512.svg',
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
      className={`dark ${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-background text-text-primary font-sans antialiased selection:bg-accent/30 selection:text-text-primary pb-24 lg:pb-0"
      >
        <a href="#main-content" className="skip-to-content-link">
          Saltar al contenido principal
        </a>
        <ToastProvider>
          <AuthProvider>
            <DualCursor />
            {children}
          </AuthProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
