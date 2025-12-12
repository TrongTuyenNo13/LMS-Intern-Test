'use client';
import { Table, Button, Input, Space, Popconfirm, message, Tag } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import { useEffect, useState } from 'react';
import { courseApi } from '@/src/lib/api';
import { Course } from '@/src/types';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function CourseListPage() {
  const [data, setData] = useState<Course[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const router = useRouter();

  const fetchCourses = async () => {
    setLoading(true);
    try {
      // MockAPI hỗ trợ filter: ?search=keyword [cite: 78]
      const params = searchText ? { search: searchText } : {};
      const res = await courseApi.get('/course', { params });
      setData(res.data);
    } catch (error) {
      message.error('Không thể tải dữ liệu');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Debounce tìm kiếm đơn giản
    const timer = setTimeout(() => {
      fetchCourses();
    }, 500);
    return () => clearTimeout(timer);
  }, [searchText]);

  const handleDelete = async (id: string) => {
    try {
      await courseApi.delete(`/course/${id}`); // [cite: 93]
      message.success('Đã xóa khóa học');
      fetchCourses(); // Reload list
    } catch (err) {
      message.error('Xóa thất bại');
    }
  };

  const columns = [
    {
      title: 'Tên khóa học',
      dataIndex: 'title',
      key: 'title',
      render: (text: string) => <span className="font-semibold">{text}</span>
    },
    {
      title: 'Ảnh',
      dataIndex: 'thumbnail',
      key: 'thumbnail',
      render: (url: string) => <img src={url} alt="thumb" className="w-12 h-12 object-cover rounded" onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/50')} />
    },
    {
      title: 'Danh mục',
      dataIndex: 'category',
      key: 'category',
    },
    {
      title: 'Cấp độ',
      dataIndex: 'level',
      key: 'level',
      render: (level: string) => <Tag color="blue">{level}</Tag>
    },
    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: Course) => (
        <Space>
          <Button 
            icon={<EditOutlined />} 
            onClick={() => router.push(`/courses/edit/${record.id}`)}
          >
            Sửa
          </Button>
          <Popconfirm 
            title="Xóa khóa học này?" 
            onConfirm={() => handleDelete(record.id)}
            okText="Xóa"
            cancelText="Hủy"
          >
            <Button icon={<DeleteOutlined />} danger>Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Danh sách khóa học</h1>
        <Link href="/courses/add">
          <Button type="primary" icon={<PlusOutlined />}>Thêm mới</Button>
        </Link>
      </div>

      <Input 
        placeholder="Tìm kiếm khóa học..." 
        prefix={<SearchOutlined />} 
        className="mb-4 max-w-md"
        onChange={(e) => setSearchText(e.target.value)}
      />

      <Table 
        columns={columns} 
        dataSource={data} 
        rowKey="id"
        loading={loading}
        pagination={{ pageSize: 10 }} // [cite: 16]
      />
    </div>
  );
}