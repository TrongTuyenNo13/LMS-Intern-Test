'use client'
import { Form, Input, Button, Select, Space, message } from "antd";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { courseApi } from "@/src/lib/api";
import {VALIDATION_MESSAGES, COURSE_LEVELS} from '@/src/lib/constants';

interface CourseFormProps {
    initialValues?: any;
    isEdit?: boolean;
    courseId?: string;
}

const CourseForm = ({initialValues, isEdit = false, courseId}: CourseFormProps) => {
    const [form] = Form.useForm();
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (initialValues) {
            form.setFieldsValue(initialValues);
        }
    }, [initialValues, form]);

    const onFinish = async (values: any) => {
        setLoading(true);
        try {
            if (isEdit && (courseId || initialValues?.id)) {
                const id =  courseId || initialValues.id;
                await courseApi.put(`/course/${id}`, values);
                message.success('Cập nhật thành công!');
            } else {
                await courseApi.post('/course', values);
                message.success('Thêm mới thành công!');
            }
            router.push('/courses');
        } catch (error) {
            message.error('Có lỗi xảy ra, vui lòng thử lại!');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Form form={form} layout="vertical" onFinish={onFinish} className="max-w-3xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Form.Item
                    name="title"
                    label="Tên khóa học"
                    rules={[{required: true, message: VALIDATION_MESSAGES.REQUIRED }]}
                >
                    <Input />
                </Form.Item>

                <Form.Item
                    name="category"
                    label="Danh mục"
                    rules={[{required: true, message: VALIDATION_MESSAGES.REQUIRED}]}
                >
                    <Input />
                </Form.Item>
            </div>

            <Form.Item
                name="level"
                label="Cấp độ"
                rules={[{ required: true, message: VALIDATION_MESSAGES.REQUIRED}]}
            >
                <Select options={COURSE_LEVELS}></Select>
            </Form.Item>

            <Form.Item
                name="thumbnail"
                label="Link ảnh Thumbnail"
                rules={[
                    { required: true, message: VALIDATION_MESSAGES.REQUIRED },
                    { type: 'url', message: VALIDATION_MESSAGES.REQUIRED}
                ]}
            >
                <Input placeholder="https://example.com/image.jpg"></Input>
            </Form.Item>

            <Form.Item name="description" label="Mô tả">
                <Input.TextArea rows={4}></Input.TextArea>
            </Form.Item>

            <Space>
                <Button type="primary" htmlType="submit" loading={loading}>
                    {isEdit ? 'Lưu thay đổi' : 'Tạo mới'}
                </Button>
                <Button onClick={() => router.back()}>Hủy</Button>
            </Space>
        </Form>
    );
};

export default CourseForm;