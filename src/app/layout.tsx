'use client';
import { Inter } from 'next/font/google';
import './globals.css';
import StyledComponentsRegistry from '@/src/components/AntdRegistry'; // Kiểm tra lại đường dẫn file này của bạn
import AuthGuard from '@/src/components/AuthGuard';

const inter = Inter({ subsets: ['latin'] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <StyledComponentsRegistry>
           {/* AuthGuard bọc toàn bộ app ở đây */}
           <AuthGuard>
              {children}
           </AuthGuard>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}