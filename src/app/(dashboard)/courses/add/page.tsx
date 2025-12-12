'use client';
import CourseForm from '@/src/components/CourseForm'; // Import đúng đường dẫn component
import { Card, Button } from 'antd';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { useRouter } from 'next/navigation';

export default function AddCoursePage() {
    const router = useRouter();

    return (
        <div className="max-w-3xl mx-auto">
             <Button 
                icon={<ArrowLeftOutlined />} 
                onClick={() => router.back()} 
                className="mb-4"
            >
                Quay lại
            </Button>
            
            <Card title="Thêm khóa học mới" className="shadow-md">
                {/* Tái sử dụng CourseForm. 
                   Không truyền initialValues -> Form sẽ hiểu là Thêm mới 
                */}
                <CourseForm initialValues={null} isEdit={false} />
            </Card>
        </div>
    );
}