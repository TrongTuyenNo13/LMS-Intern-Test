'use client';
import React, {useState} from 'react';
import { Layout, Menu, Button } from 'antd';
import { BookOutlined, LogoutOutlined } from '@ant-design/icons';
import { useRouter, usePathname }  from 'next/navigation';
import Link from 'next/link';
import { useAuthStore } from '@/src/lib/store';

const { Header, Sider, Content } = Layout;

const DashboardLayout = ({ children }: { children: React.ReactNode }) => {
  const router = useRouter();
  const pathname = usePathname();
  const logout = useAuthStore((state) => state.logout);
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <Layout className='min-h-screen'>
      <Sider collapsible collapsed={collapsed} onCollapse={(value) => setCollapsed(value)}>
        <div className='h-16 m-4 flex items-center justify-center text-white font-bold text-xl bg-white/20 rounded'>
          {collapsed ? 'LMS' : 'LMS ADMIN'}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[pathname]}
          items={[
            {
              key: '/courses',
              icon: <BookOutlined />,
              label: <Link href="/courses">Quản lý khóa học</Link>,
            },
          ]}
        ></Menu>
      </Sider>
      <Layout>
        <Header className='px-6 bg-white flex justify-end items-center'>
          <Button type="primary" danger icon={<LogoutOutlined />} onClick={handleLogout}>Đăng xuất</Button>
        </Header>
          <Content className='m-4 p-6 bg-white min-h-[280px] rounded-lg shawdow-sm'>{children}</Content>
      </Layout>
    </Layout>
  );
};

export default DashboardLayout;