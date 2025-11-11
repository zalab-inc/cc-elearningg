import { CourseCard } from '@/components/ui/CourseCard';
import { Course } from '@/types';

const popularCourses: Course[] = [
  {
    id: '1',
    title: 'Complete Web Development Bootcamp',
    description: 'Master HTML, CSS, JavaScript, React, Node.js, and more. Build real-world projects and become a full-stack developer.',
    instructor: 'Sarah Johnson',
    duration: '40 hours',
    level: 'Beginner',
    rating: 4.8,
    studentsEnrolled: 12453,
  },
  {
    id: '2',
    title: 'Data Science and Machine Learning',
    description: 'Learn Python, pandas, scikit-learn, and TensorFlow. Build predictive models and analyze complex datasets.',
    instructor: 'Michael Chen',
    duration: '35 hours',
    level: 'Intermediate',
    rating: 4.9,
    studentsEnrolled: 8932,
  },
  {
    id: '3',
    title: 'UI/UX Design Masterclass',
    description: 'Design beautiful, user-friendly interfaces. Learn Figma, design thinking, and create portfolio-ready projects.',
    instructor: 'Emily Rodriguez',
    duration: '28 hours',
    level: 'Beginner',
    rating: 4.7,
    studentsEnrolled: 15678,
  },
];

export function PopularCourses() {
  return (
    <section className="py-20 bg-zinc-50 dark:bg-zinc-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 sm:text-4xl">
            Popular Courses
          </h2>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
            Join thousands of students learning these trending courses
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {popularCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </div>
    </section>
  );
}
