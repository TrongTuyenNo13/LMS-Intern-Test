'use client';
import { useEffect, useState, use } from 'react';
import { courseApi } from '@/src/lib/api';
import CourseForm from '@/src/components/CourseForm';
import { Spin } from 'antd';

export default function EditCoursePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [initialData, setInitialData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Lấy chi tiết bản ghi theo ID [cite: 79]
        courseApi.get(`/course/${id}`)
            .then((res) => setInitialData(res.data))
            .catch(() => console.error('Lỗi load data!'))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <div className='text-center mt-10'>
        <Spin size="large"></Spin>
        </div>;

    return (
        <div>
            <h2 className='text-2xl font-bold mb-6'>Cập nhật khóa học</h2>
            {/* Truyền isEdit=true và dữ liệu ban đầu */}
            <CourseForm isEdit={true} initialValues={initialData} courseId={id} />
        </div>
    );
}