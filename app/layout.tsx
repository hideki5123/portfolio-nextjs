import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { Header } from './header'
import { Footer } from './footer'
import { ThemeProvider } from 'next-themes'

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#ffffff',
  viewportFit: 'cover',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://hideki5123.github.io/portfolio-nextjs/'),
  alternates: {
    canonical: '/'
  },
  title: {
    default: 'Hideki Koike · 小池 英貴',
    template: '%s | Portfolio',
  },
  description: "Hideki Koike leads development of applications and cloud services for retail robots at Telexistence.",
  icons: {
    icon: [
      { url: 'https://github.com/hideki5123.png', sizes: '32x32' },
      { url: 'https://github.com/hideki5123.png', sizes: '16x16' },
    ],
    apple: 'https://github.com/hideki5123.png',
  },
};

const geist = Geist({
  variable: '--font-geist',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geist.variable} ${geistMono.variable} bg-white tracking-tight antialiased dark:bg-zinc-950`}
      >
        <ThemeProvider
          enableSystem={true}
          attribute="class"
          storageKey="theme"
          defaultTheme="system"
        >
          <div className="flex min-h-screen w-full flex-col font-[family-name:var(--font-inter-tight)]">
            <Header />
            <div className="relative mx-auto w-full max-w-screen-sm lg:max-w-screen-md xl:max-w-screen-lg flex-1 px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-8">
              {children}
              <Footer />
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
