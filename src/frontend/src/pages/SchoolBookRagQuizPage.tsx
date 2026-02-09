import { useNavigate, useParams } from '@tanstack/react-router';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Brain, ChevronLeft, Sparkles } from 'lucide-react';
import { schoolBooks } from '../data/schoolBooks';
import { schoolBookLessons } from '../data/schoolBookLessonTopicsPlaceholder';

export default function SchoolBookRagQuizPage() {
  const { bookId, lessonId } = useParams({ strict: false });
  const navigate = useNavigate();

  const book = schoolBooks.find((b) => b.id === bookId);
  const lessons = schoolBookLessons[bookId as string] || [];
  const lesson = lessons.find((l) => l.id === lessonId);

  if (!book || !lesson) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="py-12 text-center">
            <Brain className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">Lesson not found.</p>
            <Button onClick={() => navigate({ to: '/school-books' })} className="mt-4">
              Back to School Books
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Button
        variant="ghost"
        onClick={() =>
          navigate({
            to: '/school-books/$bookId/$lessonId',
            params: { bookId: bookId as string, lessonId: lessonId as string },
          })
        }
        className="mb-6"
      >
        <ChevronLeft className="h-4 w-4 mr-2" />
        Back to Lesson
      </Button>

      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="secondary">{book.standard}</Badge>
          <Badge variant="outline">{book.subject}</Badge>
        </div>
        <h1 className="text-3xl font-bold mb-1">{lesson.title}</h1>
        <p className="text-muted-foreground">RAG-Based Quiz</p>
      </div>

      <Card className="border-2 border-dashed">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-amber-600" />
            RAG-Based Quiz Integration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-muted/50 rounded-lg p-6 text-center">
            <Brain className="h-16 w-16 mx-auto mb-4 text-amber-600" />
            <h3 className="text-xl font-semibold mb-2">Coming Soon</h3>
            <p className="text-muted-foreground mb-4">
              This section will be connected to a RAG (Retrieval-Augmented Generation) system with vector database
              integration to generate intelligent, context-aware quiz questions based on the lesson content.
            </p>
            <div className="bg-background rounded-md p-4 text-left text-sm space-y-2">
              <p className="font-medium">Planned Features:</p>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li>AI-generated questions based on lesson topics</li>
                <li>Context-aware answer validation</li>
                <li>Adaptive difficulty levels</li>
                <li>Detailed explanations for each answer</li>
              </ul>
            </div>
          </div>

          <div className="flex gap-3 justify-center pt-4">
            <Button
              onClick={() =>
                navigate({
                  to: '/school-books/$bookId/$lessonId',
                  params: { bookId: bookId as string, lessonId: lessonId as string },
                })
              }
              size="lg"
            >
              <ChevronLeft className="h-5 w-5 mr-2" />
              Back to Lesson
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate({ to: '/school-books/$bookId', params: { bookId: bookId as string } })}
              size="lg"
            >
              View All Lessons
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
