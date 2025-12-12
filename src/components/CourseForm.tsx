'use client';
import { Form, Input, Button, Select, Space, message } from 'antd';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { courseApi } from '../lib/api';

interface CourseFormProps {
    initialValues: any;
    isEdit?: boolean;
    courseId?: string;
}

export default function CourseForm({ initialValues, isEdit = false, courseId }: CourseFormProps) {
    const [form] = Form.useForm();
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    // Điền dữ liệu nếu là màn hình Edit
    useEffect(() => {
        if (initialValues) {
            form.setFieldsValue(initialValues);
        }
    }, [initialValues, form]);

    const onFinish = async (values: any) => {
        setLoading(true);
        try {
            const idToUpdate = courseId || initialValues?.id;

            if (isEdit && initialValues?.id) {
                // Cập nhật (PATCH/PUT) [cite: 89]
                await courseApi.put(`/course/${initialValues.id}`, values);
                message.success('Cập nhật thành công!');
            } else {
                // Thêm mới (POST) [cite: 84]
                await courseApi.post('/course', values);
                message.success('Thêm mới thành công!');
            }
            router.push('/courses'); // Quay về danh sách [cite: 34, 42]
        } catch (error) {
            message.error('Có lỗi xảy ra, vui lòng thử lại!');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Form form={form} layout='vertical' onFinish={onFinish} className='max-w-3xl'>
            <div className="grid grid-cols-2 gap-4">
                {/* Validate Required [cite: 32] */}
                <Form.Item name="title" label="Tên khóa học" rules={[{ required: true, message: 'Nhập tên khóa học' }]}>
                    <Input />
                </Form.Item>

                <Form.Item name="category" label="Danh mục" rules={[{ required: true, message: 'Nhập danh mục' }]}>
                    <Input />
                </Form.Item>
            </div>

            <Form.Item name="level" label="Cấp độ" rules={[{ required: true, message: 'Chọn cấp độ' }]}>
                <Select>
                    <Select.Option value="Beginner">Beginner</Select.Option>
                    <Select.Option value="Intermediate">Intermediate</Select.Option>
                    <Select.Option value="Advanced">Advanced</Select.Option>
                </Select>
            </Form.Item>

            <Form.Item name="thumbnail" label="link ảnh Thumbnail" rules={[{ type: 'url', message: 'Phải là URL hợp lệ' }]}>
                <Input placeholder='https://example.com/image.jpg' />
            </Form.Item>

            <Form.Item name="description" label="Mô tả">
                <Input.TextArea rows={4} />
            </Form.Item>

            <Space>
                <Button type="primary" htmlType='submit' loading={loading}>
                    {isEdit ? 'Lưu thay đổi' : 'Tạo mới'}
                </Button>
                <Button onClick={() => router.back()}>Hủy</Button>
            </Space>
        </Form>
    );
}