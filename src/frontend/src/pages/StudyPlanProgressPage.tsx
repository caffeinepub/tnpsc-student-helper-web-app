import { Link } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Calendar, TrendingUp, BookOpen, Brain } from 'lucide-react';
import RequireSignIn from '../components/auth/RequireSignIn';
import { useGetProgressMetrics } from '../hooks/useQueries';

function ProgressMetricsContent() {
  const { data: metrics, isLoading } = useGetProgressMetrics();

  if (isLoading) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <p className="text-muted-foreground">Loading your progress...</p>
        </CardContent>
      </Card>
    );
  }

  const topicsProgress = metrics
    ? (Number(metrics.completedTopicsCount) / Number(metrics.totalTopics)) * 100
    : 0;
  const planProgress = metrics ? metrics.planCompletionRate * 100 : 0;

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-amber-600" />
            Topics Progress
          </CardTitle>
          <CardDescription>
            {metrics?.completedTopicsCount.toString() || '0'} of {metrics?.totalTopics.toString() || '0'} topics
            completed
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Progress value={topicsProgress} className="h-3" />
          <p className="text-sm text-muted-foreground mt-2">{Math.round(topicsProgress)}% complete</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5 text-orange-600" />
            Study Plan Completion
          </CardTitle>
          <CardDescription>Your study plan progress</CardDescription>
        </CardHeader>
        <CardContent>
          <Progress value={planProgress} className="h-3" />
          <p className="text-sm text-muted-foreground mt-2">{Math.round(planProgress)}% complete</p>
        </CardContent>
      </Card>

      {metrics && metrics.recentQuizScores.length > 0 && (
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-red-600" />
              Recent Quiz Scores
            </CardTitle>
            <CardDescription>Your latest quiz performance</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex gap-3 flex-wrap">
              {metrics.recentQuizScores.map((score, index) => (
                <div
                  key={index}
                  className="px-4 py-2 rounded-lg bg-muted font-semibold text-lg"
                >
                  {score.toString()}%
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default function StudyPlanProgressPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Study Plan Progress</h1>
        <p className="text-muted-foreground">Track your study plan and monitor your progress</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Link to="/study-plan">
          <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
            <CardHeader>
              <div className="p-3 rounded-lg bg-muted group-hover:bg-accent transition-colors w-fit">
                <Calendar className="h-6 w-6 text-yellow-600" />
              </div>
              <CardTitle className="mt-4">Study Plan</CardTitle>
              <CardDescription>Create and manage your personalized study schedule</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="ghost" className="w-full group-hover:bg-accent">
                Go to Study Plan →
              </Button>
            </CardContent>
          </Card>
        </Link>

        <Link to="/progress">
          <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
            <CardHeader>
              <div className="p-3 rounded-lg bg-muted group-hover:bg-accent transition-colors w-fit">
                <TrendingUp className="h-6 w-6 text-amber-700" />
              </div>
              <CardTitle className="mt-4">Progress Dashboard</CardTitle>
              <CardDescription>Monitor your learning journey and achievements</CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="ghost" className="w-full group-hover:bg-accent">
                Go to Progress →
              </Button>
            </CardContent>
          </Card>
        </Link>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-4">Your Progress Summary</h2>
      </div>

      <RequireSignIn message="Sign in to view your personalized progress metrics and track your study plan completion.">
        <ProgressMetricsContent />
      </RequireSignIn>
    </div>
  );
}
