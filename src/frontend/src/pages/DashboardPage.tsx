import { Link } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, Brain, Newspaper, FileQuestion, TrendingUp } from 'lucide-react';

const exploreFeatures = [
  {
    icon: BookOpen,
    title: 'School Books',
    description: 'Access Tamil Nadu state board textbooks and study materials',
    path: '/school-books',
    color: 'text-amber-600',
  },
  {
    icon: Newspaper,
    title: 'Current Affairs',
    description: 'Stay updated with latest news and current events',
    path: '/current-affairs',
    color: 'text-orange-600',
  },
  {
    icon: Brain,
    title: 'Mock Test',
    description: 'Practice with full-length mock tests for exam preparation',
    path: '/mock-test',
    color: 'text-red-600',
  },
  {
    icon: FileQuestion,
    title: 'Previous Year Questions',
    description: 'Review and practice previous TNPSC exam questions',
    path: '/previous-year-questions',
    color: 'text-yellow-600',
  },
  {
    icon: TrendingUp,
    title: 'Study Plan Progress',
    description: 'Track your study plan and monitor your progress',
    path: '/study-plan-progress',
    color: 'text-amber-700',
  },
];

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-12 relative overflow-hidden rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 border border-amber-200 dark:border-amber-800">
        <div className="grid md:grid-cols-2 gap-8 items-center p-8 md:p-12">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">Welcome to TNPSC Helper</h1>
            <p className="text-lg text-muted-foreground">
              Your comprehensive study companion for TNPSC exam preparation. Track your progress, access quality
              resources, and test your knowledge.
            </p>
            <div className="flex gap-3 pt-2">
              <Link to="/syllabus">
                <Button size="lg" className="gap-2">
                  <BookOpen className="h-5 w-5" />
                  Start Learning
                </Button>
              </Link>
              <Link to="/mock-test">
                <Button size="lg" variant="outline" className="gap-2">
                  <Brain className="h-5 w-5" />
                  Take a Mock Test
                </Button>
              </Link>
            </div>
          </div>
          <div className="hidden md:block">
            <img
              src="/assets/generated/tnpsc-hero.dim_1600x900.png"
              alt="Study illustration"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>

      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-2">Explore Features</h2>
        <p className="text-muted-foreground">Choose a section to begin your study session</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {exploreFeatures.map((feature) => {
          const Icon = feature.icon;
          return (
            <Link key={feature.path} to={feature.path}>
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className={`p-3 rounded-lg bg-muted group-hover:bg-accent transition-colors ${feature.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                  <CardTitle className="mt-4">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="ghost" className="w-full group-hover:bg-accent">
                    Explore →
                  </Button>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
