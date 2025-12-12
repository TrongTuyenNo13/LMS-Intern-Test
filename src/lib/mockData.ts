export interface Course {
  id: string;
  title: string;
  category: string;
  level: string;
  description: string;
  thumbnail: string;
  numberOfLesson: number;
}

export const INITIAL_COURSES: Course[] = [
  {
    id: '1',
    title: 'Lập trình ReactJS Pro',
    category: 'Frontend',
    level: 'Beginner',
    description: 'Khóa học React từ cơ bản đến nâng cao cho người mới bắt đầu',
    thumbnail: 'https://placehold.co/100x60/png',
    numberOfLesson: 22
  },
  {
    id: '2',
    title: 'NodeJS & Express',
    category: 'Backend',
    level: 'Advanced',
    description: 'Xây dựng RESTful API hiệu suất cao',
    thumbnail: 'https://placehold.co/100x60/png',
    numberOfLesson: 15
  },
  {
    id: '3',
    title: 'Next.js 14 Fullstack',
    category: 'Fullstack',
    level: 'Intermediate',
    description: 'Làm chủ Next.js App Router mới nhất',
    thumbnail: 'https://placehold.co/100x60/png',
    numberOfLesson: 30
  }
];