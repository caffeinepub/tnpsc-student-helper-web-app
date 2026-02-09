import { useState, useRef, useEffect } from 'react';
import { useNavigate, useParams } from '@tanstack/react-router';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { BookOpen, ChevronLeft, ChevronRight, Brain, Upload, FileText, RotateCcw, Loader2, AlertCircle } from 'lucide-react';
import { schoolBooks } from '../data/schoolBooks';
import { schoolBookLessons } from '../data/schoolBookLessonTopicsPlaceholder';
import { useLesson8PdfTopics } from '../features/school-books/useLesson8PdfTopics';
import { useGetLessonTopics, useMarkTopicCompleted } from '../features/school-books/useSchoolBookContent';
import { useSelectionCapture } from '../features/ask-ai/useSelectionCapture';
import { useAskAI } from '../features/ask-ai/useAskAI';

export default function SchoolBookTopicReaderPage() {
  const { bookId, lessonId } = useParams({ strict: false });
  const navigate = useNavigate();
  const [currentTopicIndex, setCurrentTopicIndex] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  
  // PDF handling for Lesson 8
  const isLesson8 = bookId === 'tn-10-history' && lessonId === 'lesson-8';
  const { topics: pdfTopics, isLoading: pdfLoading, error: pdfError, loadFromFile, reset } = useLesson8PdfTopics();
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  // Canister content hooks
  const { data: canisterTopics, isLoading: canisterLoading } = useGetLessonTopics(
    bookId as string,
    lessonId as string
  );
  const markCompleted = useMarkTopicCompleted();

  // Ask AI hooks
  const askAIMutation = useAskAI();
  const { selectedText } = useSelectionCapture({
    containerRef: contentRef,
    onSelectionChange: (text) => {
      // Selection captured - available for programmatic Ask AI usage
      if (text) {
        console.log('Text selected:', text.substring(0, 50) + '...');
      }
    },
  });

  const book = schoolBooks.find((b) => b.id === bookId);
  const lessons = schoolBookLessons[bookId as string] || [];
  const lesson = lessons.find((l) => l.id === lessonId);

  // Determine which topics to use (priority: canister > PDF > placeholder)
  const topics = canisterTopics && canisterTopics.length > 0
    ? canisterTopics
    : isLesson8 && pdfTopics
    ? pdfTopics
    : lesson?.topics || [];
  const currentTopic = topics[currentTopicIndex];

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    setUploadError(null);

    try {
      await loadFromFile(file);
      setCurrentTopicIndex(0);
    } catch (error) {
      setUploadError(error instanceof Error ? error.message : 'Failed to load PDF');
    } finally {
      setIsUploading(false);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleReset = () => {
    reset();
    setCurrentTopicIndex(0);
    setUploadError(null);
  };

  const handleUsePlaceholder = () => {
    setUploadError(null);
  };

  if (!book || !lesson) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="py-12 text-center">
            <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">Lesson not found.</p>
            <Button onClick={() => navigate({ to: '/school-books' })} className="mt-4">
              Back to School Books
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handleNextTopic = () => {
    if (currentTopicIndex < topics.length - 1) {
      // Mark current topic as completed
      if (currentTopic && bookId && lessonId) {
        markCompleted.mutate({
          bookId: bookId as string,
          lessonId: lessonId as string,
          topicId: currentTopic.title,
        });
      }
      setCurrentTopicIndex(currentTopicIndex + 1);
    }
  };

  const handleQuiz = () => {
    navigate({
      to: '/school-books/$bookId/$lessonId/quiz',
      params: { bookId: bookId as string, lessonId: lessonId as string },
    });
  };

  const isLastTopic = currentTopicIndex === topics.length - 1;

  // Show loading state for Lesson 8 PDF or canister
  if ((isLesson8 && pdfLoading) || canisterLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card>
          <CardContent className="py-12 text-center">
            <Loader2 className="h-12 w-12 mx-auto mb-4 text-amber-600 animate-spin" />
            <p className="text-muted-foreground">Loading lesson data...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Show empty state for Lesson 8 if no PDF loaded and no canister content
  if (isLesson8 && !pdfTopics && (!canisterTopics || canisterTopics.length === 0)) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Button
          variant="ghost"
          onClick={() => navigate({ to: '/school-books/$bookId', params: { bookId: bookId as string } })}
          className="mb-6"
        >
          <ChevronLeft className="h-4 w-4 mr-2" />
          Back to Lessons
        </Button>

        <div className="mb-6">
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="secondary">{book.standard}</Badge>
            <Badge variant="outline">{book.subject}</Badge>
          </div>
          <h1 className="text-3xl font-bold mb-1">{lesson.title}</h1>
          <p className="text-muted-foreground">PDF-Based Lesson Reader</p>
        </div>

        <Card className="border-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-6 w-6 text-amber-600" />
              Load Lesson 8 PDF
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-muted/50 rounded-lg p-6 text-center">
              <Upload className="h-16 w-16 mx-auto mb-4 text-amber-600" />
              <h3 className="text-xl font-semibold mb-2">No PDF Loaded</h3>
              <p className="text-muted-foreground mb-6">
                To read Lesson 8 content, please upload the 10th History Lesson 8 PDF. The app will automatically extract and organize the content into topics for easy reading.
              </p>

              <input
                ref={fileInputRef}
                type="file"
                accept="application/pdf"
                onChange={handleFileSelect}
                className="hidden"
                disabled={isUploading}
              />

              <Button
                size="lg"
                onClick={() => fileInputRef.current?.click()}
                disabled={isUploading}
                className="mb-4"
              >
                {isUploading ? (
                  <>
                    <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                    Processing PDF...
                  </>
                ) : (
                  <>
                    <Upload className="h-5 w-5 mr-2" />
                    Upload PDF File
                  </>
                )}
              </Button>

              {uploadError && (
                <Alert variant="destructive" className="mt-4">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{uploadError}</AlertDescription>
                </Alert>
              )}

              <div className="mt-6 pt-6 border-t">
                <p className="text-sm text-muted-foreground mb-3">
                  Don't have the PDF? You can continue with placeholder content:
                </p>
                <Button
                  variant="outline"
                  onClick={handleUsePlaceholder}
                  disabled={isUploading}
                >
                  Use Placeholder Content
                </Button>
              </div>
            </div>

            <div className="bg-background rounded-md p-4 text-sm space-y-2">
              <p className="font-medium">How it works:</p>
              <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                <li>Upload the Lesson 8 PDF from your device</li>
                <li>The app extracts text content automatically</li>
                <li>Content is split into topics for easy reading</li>
                <li>Your progress is saved locally in your browser</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Show error state with fallback option
  if (isLesson8 && pdfError && !pdfTopics) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Button
          variant="ghost"
          onClick={() => navigate({ to: '/school-books/$bookId', params: { bookId: bookId as string } })}
          className="mb-6"
        >
          <ChevronLeft className="h-4 w-4 mr-2" />
          Back to Lessons
        </Button>

        <Card className="border-2 border-destructive">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive">
              <AlertCircle className="h-6 w-6" />
              PDF Processing Error
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert variant="destructive">
              <AlertDescription>{pdfError}</AlertDescription>
            </Alert>

            <div className="flex gap-3 justify-center pt-4">
              <Button onClick={() => fileInputRef.current?.click()}>
                <Upload className="h-5 w-5 mr-2" />
                Try Another PDF
              </Button>
              <Button variant="outline" onClick={handleUsePlaceholder}>
                Use Placeholder Content
              </Button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf"
              onChange={handleFileSelect}
              className="hidden"
            />
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Button
        variant="ghost"
        onClick={() => navigate({ to: '/school-books/$bookId', params: { bookId: bookId as string } })}
        className="mb-6"
      >
        <ChevronLeft className="h-4 w-4 mr-2" />
        Back to Lessons
      </Button>

      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="secondary">{book.standard}</Badge>
          <Badge variant="outline">{book.subject}</Badge>
          {isLesson8 && pdfTopics && (
            <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
              <FileText className="h-3 w-3 mr-1" />
              PDF Content
            </Badge>
          )}
          {canisterTopics && canisterTopics.length > 0 && (
            <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
              Server Content
            </Badge>
          )}
        </div>
        <h1 className="text-3xl font-bold mb-1">{lesson.title}</h1>
        <p className="text-muted-foreground">
          Topic {currentTopicIndex + 1} of {topics.length}
        </p>
      </div>

      {isLesson8 && pdfTopics && (
        <div className="mb-4">
          <Button variant="outline" size="sm" onClick={handleReset}>
            <RotateCcw className="h-4 w-4 mr-2" />
            Reset & Load New PDF
          </Button>
        </div>
      )}

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>{currentTopic?.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div ref={contentRef} className="prose prose-slate max-w-none">
            <p className="whitespace-pre-wrap">{currentTopic?.content}</p>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between items-center">
        <div className="text-sm text-muted-foreground">
          Progress: {currentTopicIndex + 1} / {topics.length}
        </div>
        <div className="flex gap-3">
          {!isLastTopic ? (
            <Button onClick={handleNextTopic} size="lg">
              Next Topic
              <ChevronRight className="h-5 w-5 ml-2" />
            </Button>
          ) : (
            <div className="flex flex-col items-end gap-3">
              <div className="text-center">
                <p className="text-lg font-semibold text-green-700 mb-2">
                  🎉 Lesson Complete!
                </p>
                <p className="text-sm text-muted-foreground mb-3">
                  You've finished all topics in this lesson.
                </p>
              </div>
              <Button onClick={handleQuiz} size="lg">
                <Brain className="h-5 w-5 mr-2" />
                Take Quiz
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
