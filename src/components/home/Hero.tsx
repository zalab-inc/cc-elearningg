import { Button } from '@/components/ui/Button';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 to-white dark:from-zinc-900 dark:to-black py-20 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-6xl">
            Transform Your Future with{' '}
            <span className="text-blue-600">Quality Education</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Access thousands of courses from industry experts. Learn at your own pace,
            earn certifications, and advance your career with LearnHub.
          </p>
          <div className="mt-10 flex items-center justify-center gap-4">
            <Button size="lg">
              Get Started Free
            </Button>
            <Button variant="outline" size="lg">
              Explore Courses
            </Button>
          </div>

          <div className="mt-16 grid grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-blue-600">10K+</div>
              <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Active Students</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600">500+</div>
              <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Expert Instructors</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600">1,000+</div>
              <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">Courses</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
