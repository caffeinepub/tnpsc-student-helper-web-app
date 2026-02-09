import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Brain, History } from 'lucide-react';
import { quizData } from '../data/quizzes';
import QuizRunner from '../components/quizzes/QuizRunner';
import QuizHistory from '../components/quizzes/QuizHistory';

export default function QuizzesPage() {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState('select');

  const handleStartQuiz = (topic: string) => {
    setSelectedTopic(topic);
    setActiveTab('quiz');
  };

  const handleQuizComplete = () => {
    setSelectedTopic(null);
    setActiveTab('select');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Quizzes</h1>
        <p className="text-muted-foreground">Test your knowledge with topic-based MCQ quizzes</p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="select">
            <Brain className="h-4 w-4 mr-2" />
            Take Quiz
          </TabsTrigger>
          <TabsTrigger value="history">
            <History className="h-4 w-4 mr-2" />
            History
          </TabsTrigger>
        </TabsList>

        <TabsContent value="select" className="mt-6">
          {selectedTopic ? (
            <QuizRunner topic={selectedTopic} onComplete={handleQuizComplete} />
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.keys(quizData).map((topic) => (
                <Card key={topic} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle>{topic}</CardTitle>
                    <CardDescription>{quizData[topic].length} questions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button onClick={() => handleStartQuiz(topic)} className="w-full">
                      Start Quiz
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="history" className="mt-6">
          <QuizHistory />
        </TabsContent>
      </Tabs>
    </div>
  );
}
