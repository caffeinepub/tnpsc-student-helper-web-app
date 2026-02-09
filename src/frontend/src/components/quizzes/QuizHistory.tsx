import { useGetQuizHistory } from '../../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { History } from 'lucide-react';
import RequireSignIn from '../auth/RequireSignIn';

export default function QuizHistory() {
  const { data: history = [] } = useGetQuizHistory();

  return (
    <RequireSignIn message="Sign in to view your quiz history and track your performance over time.">
      {history.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <History className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">No quiz attempts yet.</p>
            <p className="text-sm text-muted-foreground mt-2">Take a quiz to see your history here!</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {history
            .sort((a, b) => Number(b.id) - Number(a.id))
            .map((entry) => {
              const score = Math.round((Number(entry.correctAnswers) / Number(entry.totalQuestions)) * 100);
              return (
                <Card key={Number(entry.id)}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle>Quiz Attempt #{Number(entry.id) + 1}</CardTitle>
                        <CardDescription>
                          {Number(entry.correctAnswers)} / {Number(entry.totalQuestions)} correct
                        </CardDescription>
                      </div>
                      <Badge
                        className={
                          score >= 80 ? 'bg-green-600' : score >= 60 ? 'bg-amber-600' : 'bg-red-600'
                        }
                      >
                        {score}%
                      </Badge>
                    </div>
                  </CardHeader>
                </Card>
              );
            })}
        </div>
      )}
    </RequireSignIn>
  );
}
