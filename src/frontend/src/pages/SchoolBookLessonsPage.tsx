import { useNavigate, useParams } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BookOpen, ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import { schoolBooks } from '../data/schoolBooks';
import { schoolBookLessons } from '../data/schoolBookLessonTopicsPlaceholder';

export default function SchoolBookLessonsPage() {
  const { bookId } = useParams({ strict: false });
  const navigate = useNavigate();

  const book = schoolBooks.find((b) => b.id === bookId);
  const lessons = schoolBookLessons[bookId as string] || [];

  if (!book) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="py-12 text-center">
            <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">Book not found.</p>
            <Button onClick={() => navigate({ to: '/school-books' })} className="mt-4">
              Back to School Books
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleLessonClick = (lessonId: string) => {
    navigate({ to: '/school-books/$bookId/$lessonId', params: { bookId: bookId as string, lessonId } });
  };

  const isLesson8 = (lessonId: string) => {
    return bookId === 'tn-10-history' && lessonId === 'lesson-8';
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Button
        variant="ghost"
        onClick={() => navigate({ to: '/school-books' })}
        className="mb-6"
      >
        <ChevronLeft className="h-4 w-4 mr-2" />
        Back to School Books
      </Button>

      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <BookOpen className="h-8 w-8 text-amber-600" />
          <h1 className="text-3xl font-bold">{book.title}</h1>
        </div>
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="secondary">{book.standard}</Badge>
          <Badge variant="outline">{book.subject}</Badge>
        </div>
        {book.description && <p className="text-muted-foreground">{book.description}</p>}
      </div>

      {lessons.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">No lessons available for this book yet.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold mb-4">Lessons</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {lessons.map((lesson) => (
              <Card
                key={lesson.id}
                className="hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => handleLessonClick(lesson.id)}
              >
                <CardHeader>
                  <CardTitle className="text-lg flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      {lesson.title}
                      {isLesson8(lesson.id) && (
                        <FileText className="h-4 w-4 text-amber-600" />
                      )}
                    </span>
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                  </CardTitle>
                  <CardDescription>
                    {lesson.topics.length} {lesson.topics.length === 1 ? 'topic' : 'topics'}
                    {isLesson8(lesson.id) && (
                      <Badge variant="outline" className="ml-2 text-xs">
                        PDF-based
                      </Badge>
                    )}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
