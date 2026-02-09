import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Brain, Clock, FileQuestion } from 'lucide-react';
import { quizData } from '../data/quizzes';
import QuizRunner from '../components/quizzes/QuizRunner';

export default function MockTestPage() {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);

  const handleStartMockTest = (topic: string) => {
    setSelectedTopic(topic);
  };

  const handleTestComplete = () => {
    setSelectedTopic(null);
  };

  if (selectedTopic) {
    return (
      <div className="container mx-auto px-4 py-8">
        <QuizRunner topic={selectedTopic} onComplete={handleTestComplete} />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Mock Test</h1>
        <p className="text-muted-foreground">Practice with full-length mock tests for exam preparation</p>
      </div>

      <Card className="mb-8 bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 border-amber-200 dark:border-amber-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-6 w-6 text-amber-600" />
            About Mock Tests
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start gap-3">
            <FileQuestion className="h-5 w-5 text-amber-600 mt-0.5" />
            <div>
              <p className="font-medium">Topic-based Questions</p>
              <p className="text-sm text-muted-foreground">
                Each mock test contains multiple-choice questions from a specific topic
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="h-5 w-5 text-amber-600 mt-0.5" />
            <div>
              <p className="font-medium">Self-paced Practice</p>
              <p className="text-sm text-muted-foreground">
                Take your time to answer each question and review your performance
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-4">Select a Topic</h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.keys(quizData).map((topic) => (
          <Card key={topic} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle>{topic}</CardTitle>
              <CardDescription>{quizData[topic].length} questions</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => handleStartMockTest(topic)} className="w-full gap-2">
                <Brain className="h-4 w-4" />
                Start Mock Test
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
