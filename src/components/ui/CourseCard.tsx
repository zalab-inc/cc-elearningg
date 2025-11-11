import { Course } from '@/types';
import { Card } from './Card';
import { Button } from './Button';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Card className="group hover:shadow-lg transition-shadow">
      <div className="aspect-video w-full bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg mb-4" />

      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
          <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded">
            {course.level}
          </span>
          <span>{course.duration}</span>
        </div>

        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 group-hover:text-blue-600 dark:group-hover:text-blue-400">
          {course.title}
        </h3>

        <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2">
          {course.description}
        </p>

        <div className="flex items-center justify-between pt-2">
          <div className="text-sm text-zinc-600 dark:text-zinc-400">
            by {course.instructor}
          </div>
        </div>

        <Button variant="primary" size="sm" className="w-full">
          Enroll Now
        </Button>
      </div>
    </Card>
  );
}
