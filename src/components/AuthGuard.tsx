'use client';
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Spin } from 'antd';

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthorized, setIsAuthorized] = useState(false);

  useEffect(() => {
    if (pathname === '/login') {
      setIsAuthorized(true);
      return;
    }

    const token = localStorage.getItem('access_token');

    if (!token || token === 'undefined' || token === 'null') {
      setIsAuthorized(false);
      router.push('/login');
    } else {
      setIsAuthorized(true);
    }
  }, [pathname, router]);

  if (!isAuthorized) {
    return (
      // 👇 SỬA LẠI ĐOẠN NÀY
      <div className="flex h-screen w-full flex-col items-center justify-center bg-gray-50">
        {/* Bỏ thuộc tính tip bên trong Spin */}
        <Spin size="large" />
        
        {/* Đưa dòng chữ ra ngoài thành thẻ p riêng biệt */}
        <p className="mt-4 text-gray-500 font-medium">Đang kiểm tra bảo mật...</p>
      </div>
    );
  }

  return <>{children}</>;
}