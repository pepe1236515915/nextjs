import './globals.css';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Portfolio TCAS69 — ระบบจัดการ Portfolio',
  description: 'ระบบจัดการ Portfolio สำหรับสมัครเข้าศึกษาต่อ',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="th">
      <body>
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50">
          <header className="bg-white/80 backdrop-blur-md shadow-lg sticky top-0 z-10">
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-20">
                <Link href="/" className="flex items-center space-x-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-violet-600 to-fuchsia-500 transform group-hover:rotate-6 transition-all duration-300 shadow-lg shadow-violet-500/30" />
                  <span className="text-2xl font-bold bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent">
                    Portfolio TCAS69
                  </span>
                </Link>

                <div className="flex items-center space-x-8">
                  <Link href="/" className="nav-link">หน้าหลัก</Link>
                  <Link href="/students" className="nav-link">รายชื่อนักศึกษา</Link>
                </div>
              </div>
            </nav>
          </header>

          <main className="flex-1 py-16 px-4 sm:px-6 lg:px-8 animate-fadeIn">
            <div className="max-w-7xl mx-auto space-y-8">
              {children}
            </div>
          </main>

          <footer className="bg-white/80 backdrop-blur-md border-t border-violet-100 py-8 mt-auto">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <p className="text-center text-sm text-gray-600">
                © {new Date().getFullYear()} Portfolio TCAS69 — พัฒนาเพื่อการศึกษา
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}