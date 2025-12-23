'use client'
import { Table, Button, Input, Space, Popconfirm, message, Tag } from 'antd';
import { EditOutlined, DeleteOutlined, PlusOutlined, SearchOutlined } from '@ant-design/icons';
import { useEffect, useState} from 'react';
import { courseApi } from '@/src/lib/api';
import { Course } from '@/src/types';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { PAGE_SIZE } from '@/src/lib/constants';

const CourseListPage = () => {
  const [data, setData] = useState<Course[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const router = useRouter();

  const fecthCourses = async () => {
    setLoading(true);
    try {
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
    const timer = setTimeout(() => {
      fecthCourses();
    }, 500);
    return () => clearTimeout(timer);
  }, [searchText]);

  const handleDelete = async (id: string) => {
    try {
      await courseApi.delete(`/course/${id}`);
      message.success('Đã xóa khóa học');
      fecthCourses();
    } catch (err) {
      message.error('Xóa thất bại! Vui lòng thử lại.')
    }
  };

   const columns = [
    {
      title: 'Tên khóa học',
      dataIndex: 'title',
      key: 'title',
      render: (text: string) => <span className='font-semibold'>{text}</span>
    },

    {
      title: 'Ảnh',
      dataIndex: 'thumbnail',
      key: 'thumbnail',
      render: (url: string) => (
        <img
          src={url}
          alt="thumb"
          className='w-12 h-12 object-cover rounded border border-gray-200'
          onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/50')}
        ></img>
      )
    },

    {
      title: 'Cấp độ',
      dataIndex: 'level',
      key: 'level',
      render: (level: string) => {
        const color = level === 'Advanced' ? 'red' : level === 'Intermediate' ? 'green' : 'blue';
        return <Tag color={color}>{level}</Tag>;
      }
    },

    {
      title: 'Hành động',
      key: 'action',
      render: (_: any, record: Course) => (
        <Space>
          <Button
            icon={<EditOutlined></EditOutlined>}
            onClick={() => router.push(`/courses/edit/${record.id}`)}
          >
           Sửa            
          </Button>

          <Popconfirm
            title="Bạn muốn xóa khóa học này?"
            onConfirm={() => handleDelete(record.id)}
            okText="Xóa"
            cancelText="Hủy"
          >
            <Button icon={<DeleteOutlined></DeleteOutlined>} danger>Xóa</Button>
          </Popconfirm>
        </Space>
      ),
    },
   ];

   return (
    <div>
      <div className='flex justify-between items-center mb-4'>
        <h1 className='text-2xl font-bold'>Danh sách khóa học</h1>
        <Link href="/courses/add">
          <Button type="primary" icon={<PlusOutlined></PlusOutlined>}>Thêm mới</Button>
        </Link>
      </div>

      <Input
        placeholder='Tìm kiếm khóa học...'
        prefix={<SearchOutlined></SearchOutlined>}
        className='mb-4 max-w-md'
        onChange={(e) => setSearchText(e.target.value)}
      >
      </Input>

      <Table
        columns={columns}
        dataSource={data}
        rowKey="id"
        loading={loading}
        pagination={{ pageSize: PAGE_SIZE}}
      >
      </Table>
    </div>
   );
};

export default CourseListPage;