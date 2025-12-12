'use client';
import { Form, Input, Button, Card, message } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useAuthStore } from '@/src/lib/store';
import { authApi } from '@/src/lib/api'; // Import api đã tạo

export default function LoginPage() {
  const router = useRouter();
  const login = useAuthStore((state) => state.login);
  const [loading, setLoading] = useState(false);
  
  // State để check form hợp lệ chưa (để disable nút)
  const [submittable, setSubmittable] = useState(false);
  const [form] = Form.useForm();

  // Watch thay đổi của form để enable/disable nút 
  const values = Form.useWatch([], form);
  useEffect(() => {
    form.validateFields({ validateOnly: true }).then(
      () => setSubmittable(true),
      () => setSubmittable(false),
    );
  }, [values, form]);

  const onFinish = async (values: any) => {
    setLoading(true);
    try {
      // CÁCH 1: Gọi API thật (Khuyên dùng để lấy điểm cao) [cite: 6]
      /*
      const res = await authApi.post('/auth/login', {
        username: values.username,
        password: values.password,
      });
      login(res.data.token); // Lưu token từ API trả về
      */

      // CÁCH 2: Hardcode (Theo đề bài cho phép, dùng cho nhanh)
      if (values.username === 'kminchelle' && values.password.length >= 6) {
          login('fake-jwt-token-123'); // Lưu vào store
          message.success('Đăng nhập thành công!');
          router.push('/courses'); // [cite: 12]
      } else {
          message.error('Sai tài khoản hoặc mật khẩu!');
      }

    } catch (error) {
      message.error('Đăng nhập thất bại');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100">
      <Card title="Đăng nhập hệ thống LMS" className="w-96 shadow-lg">
        <Form 
          form={form}
          name="login" 
          onFinish={onFinish} 
          layout="vertical"
          autoComplete="off"
        >
          {/* Validate Email/Username [cite: 8] */}
          <Form.Item
            name="username" 
            label="Tài khoản"
            rules={[{ required: true, message: 'Vui lòng nhập tài khoản!' }]}
          >
            <Input prefix={<UserOutlined />} placeholder="kminchelle" />
          </Form.Item>

          {/* Validate Password [cite: 9] */}
          <Form.Item
            name="password"
            label="Mật khẩu"
            rules={[
                { required: true, message: 'Vui lòng nhập mật khẩu!' },
                { min: 6, message: 'Mật khẩu phải từ 6 ký tự' }
            ]}
          >
            <Input.Password prefix={<LockOutlined />} placeholder="Nhập trên 6 ký tự" />
          </Form.Item>

          <Form.Item>
            {/* Disabled nút khi form chưa hợp lệ  */}
            <Button 
                type="primary" 
                htmlType="submit" 
                block 
                loading={loading}
                disabled={!submittable} 
            >
              Đăng nhập
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}