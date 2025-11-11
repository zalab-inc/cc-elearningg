import { Hero } from '@/components/home/Hero';
import { Features } from '@/components/home/Features';
import { PopularCourses } from '@/components/home/PopularCourses';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Features />
      <PopularCourses />
    </div>
  );
}
