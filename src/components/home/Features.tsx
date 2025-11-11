import { Card } from '@/components/ui/Card';

const features = [
  {
    title: 'Expert Instructors',
    description: 'Learn from industry professionals with years of real-world experience.',
    icon: '👨‍🏫',
  },
  {
    title: 'Flexible Learning',
    description: 'Study at your own pace with lifetime access to course materials.',
    icon: '⏰',
  },
  {
    title: 'Certifications',
    description: 'Earn recognized certificates to boost your professional credentials.',
    icon: '🎓',
  },
  {
    title: 'Interactive Content',
    description: 'Engage with quizzes, projects, and hands-on assignments.',
    icon: '💡',
  },
  {
    title: 'Community Support',
    description: 'Connect with peers and instructors through forums and discussions.',
    icon: '🤝',
  },
  {
    title: 'Career Resources',
    description: 'Access job boards, resume reviews, and career guidance.',
    icon: '🚀',
  },
];

export function Features() {
  return (
    <section className="py-20 bg-white dark:bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100 sm:text-4xl">
            Why Choose LearnHub?
          </h2>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
            Everything you need to succeed in your learning journey
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <Card key={index} className="text-center">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
