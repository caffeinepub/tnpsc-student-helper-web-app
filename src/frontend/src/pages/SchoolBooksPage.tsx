import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { BookOpen, Search } from 'lucide-react';
import { schoolBooks } from '../data/schoolBooks';

export default function SchoolBooksPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const filteredBooks = schoolBooks.filter(
    (book) =>
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.standard.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.subject.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const groupedBooks = filteredBooks.reduce((acc, book) => {
    if (!acc[book.standard]) {
      acc[book.standard] = [];
    }
    acc[book.standard].push(book);
    return acc;
  }, {} as Record<string, typeof schoolBooks>);

  const handleBookClick = (bookId: string) => {
    navigate({ to: '/school-books/$bookId', params: { bookId } });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">School Books</h1>
        <p className="text-muted-foreground">Tamil Nadu State Board textbooks and study materials</p>
      </div>

      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by standard, subject, or title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {Object.keys(groupedBooks).length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <BookOpen className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">No books found matching your search.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-8">
          {Object.entries(groupedBooks)
            .sort((a, b) => {
              const numA = parseInt(a[0].replace('Standard ', ''));
              const numB = parseInt(b[0].replace('Standard ', ''));
              return numA - numB;
            })
            .map(([standard, books]) => (
              <div key={standard}>
                <h2 className="text-xl font-semibold mb-4">{standard}</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {books.map((book) => (
                    <Card
                      key={book.id}
                      className="hover:shadow-md transition-shadow cursor-pointer"
                      onClick={() => handleBookClick(book.id)}
                    >
                      <CardHeader>
                        <div className="flex items-start justify-between mb-2">
                          <BookOpen className="h-5 w-5 text-amber-600" />
                          <Badge variant="secondary">{book.subject}</Badge>
                        </div>
                        <CardTitle className="text-lg">{book.title}</CardTitle>
                        {book.description && <CardDescription>{book.description}</CardDescription>}
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
