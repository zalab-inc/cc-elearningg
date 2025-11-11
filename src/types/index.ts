export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  duration: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  thumbnail?: string;
  rating?: number;
  studentsEnrolled?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  enrolledCourses?: string[];
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  description: string;
  videoUrl?: string;
  duration: string;
  order: number;
}
