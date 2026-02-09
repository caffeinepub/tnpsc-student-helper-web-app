import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, XCircle, Trophy } from 'lucide-react';

interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
}

interface QuizReviewProps {
  topic: string;
  questions: QuizQuestion[];
  answers: Record<number, number>;
  score: number;
  onClose: () => void;
}

export default function QuizReview({ topic, questions, answers, score, onClose }: QuizReviewProps) {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Card className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 border-amber-200 dark:border-amber-800">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <Trophy className="h-16 w-16 text-amber-600" />
          </div>
          <CardTitle className="text-3xl">Quiz Complete!</CardTitle>
          <CardDescription className="text-lg">
            You scored <span className="font-bold text-foreground">{score}%</span> on the {topic} quiz
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <Button onClick={onClose} size="lg">
            Back to Quizzes
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Review Your Answers</h2>
        {questions.map((question, index) => {
          const userAnswer = answers[index];
          const isCorrect = userAnswer === question.correctAnswerIndex;

          return (
            <Card key={index}>
              <CardHeader>
                <div className="flex items-start gap-3">
                  {isCorrect ? (
                    <CheckCircle2 className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                  ) : (
                    <XCircle className="h-6 w-6 text-red-600 flex-shrink-0 mt-1" />
                  )}
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-2">
                      Question {index + 1}: {question.question}
                    </CardTitle>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {question.options.map((option, optionIndex) => {
                  const isUserAnswer = userAnswer === optionIndex;
                  const isCorrectAnswer = question.correctAnswerIndex === optionIndex;

                  return (
                    <div
                      key={optionIndex}
                      className={`p-3 rounded-lg border ${
                        isCorrectAnswer
                          ? 'bg-green-50 dark:bg-green-950/20 border-green-600'
                          : isUserAnswer
                            ? 'bg-red-50 dark:bg-red-950/20 border-red-600'
                            : 'bg-muted'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{option}</span>
                        {isCorrectAnswer && <Badge className="bg-green-600">Correct Answer</Badge>}
                        {isUserAnswer && !isCorrectAnswer && <Badge variant="destructive">Your Answer</Badge>}
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
