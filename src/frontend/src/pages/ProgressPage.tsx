import { useGetProgressMetrics } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { TrendingUp, BookOpen, Calendar, Brain } from 'lucide-react';
import RequireSignIn from '../components/auth/RequireSignIn';

export default function ProgressPage() {
  const { data: metrics } = useGetProgressMetrics();

  const topicsProgress = metrics
    ? (Number(metrics.completedTopicsCount) / Number(metrics.totalTopics)) * 100
    : 0;
  const planProgress = metrics ? metrics.planCompletionRate * 100 : 0;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Progress</h1>
        <p className="text-muted-foreground">Monitor your learning journey and achievements</p>
      </div>

      <RequireSignIn message="Sign in to view your progress and track your learning journey.">
        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-amber-600" />
                <CardTitle>Topics Completed</CardTitle>
              </div>
              <CardDescription>Your progress through the syllabus</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold">
                  {metrics ? Number(metrics.completedTopicsCount) : 0}
                </span>
                <span className="text-muted-foreground">/ {metrics ? Number(metrics.totalTopics) : 0}</span>
              </div>
              <Progress value={topicsProgress} className="h-2" />
              <p className="text-sm text-muted-foreground">{topicsProgress.toFixed(0)}% complete</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <Calendar className="h-5 w-5 text-orange-600" />
                <CardTitle>Study Plan</CardTitle>
              </div>
              <CardDescription>Your scheduled tasks completion rate</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-3xl font-bold">{planProgress.toFixed(0)}%</span>
                <span className="text-muted-foreground">completed</span>
              </div>
              <Progress value={planProgress} className="h-2" />
              <p className="text-sm text-muted-foreground">Keep up the great work!</p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-red-600" />
              <CardTitle>Recent Quiz Scores</CardTitle>
            </div>
            <CardDescription>Your latest quiz performance</CardDescription>
          </CardHeader>
          <CardContent>
            {metrics && metrics.recentQuizScores.length > 0 ? (
              <div className="space-y-3">
                {metrics.recentQuizScores.map((score, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted">
                    <span className="text-sm font-medium">Quiz {metrics.recentQuizScores.length - index}</span>
                    <span className="text-lg font-bold">{Number(score)}%</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-8">
                No quiz attempts yet. Take a quiz to see your scores here!
              </p>
            )}
          </CardContent>
        </Card>
      </RequireSignIn>
    </div>
  );
}
