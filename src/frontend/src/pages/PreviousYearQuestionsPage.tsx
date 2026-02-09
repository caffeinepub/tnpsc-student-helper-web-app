import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { FileQuestion, Search, ExternalLink } from 'lucide-react';
import { previousYearQuestions } from '../data/previousYearQuestions';

export default function PreviousYearQuestionsPage() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredQuestions = previousYearQuestions.filter(
    (item) =>
      item.examName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.post.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.year.toString().includes(searchQuery)
  );

  const groupedQuestions = filteredQuestions.reduce((acc, item) => {
    if (!acc[item.year]) {
      acc[item.year] = [];
    }
    acc[item.year].push(item);
    return acc;
  }, {} as Record<number, typeof previousYearQuestions>);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Previous Year Questions</h1>
        <p className="text-muted-foreground">Review and practice previous TNPSC exam questions</p>
      </div>

      <div className="mb-6">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search by exam, post, or year..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {Object.keys(groupedQuestions).length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <FileQuestion className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <p className="text-muted-foreground">No previous year questions found matching your search.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-8">
          {Object.entries(groupedQuestions)
            .sort((a, b) => parseInt(b[0]) - parseInt(a[0]))
            .map(([year, items]) => (
              <div key={year}>
                <h2 className="text-xl font-semibold mb-4">{year}</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {items.map((item) => (
                    <Card key={item.id} className="hover:shadow-md transition-shadow">
                      <CardHeader>
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <FileQuestion className="h-5 w-5 text-yellow-600" />
                          <Badge variant="secondary">{item.year}</Badge>
                        </div>
                        <CardTitle className="text-lg">{item.examName}</CardTitle>
                        <CardDescription>{item.post}</CardDescription>
                      </CardHeader>
                      {item.url && (
                        <CardContent>
                          <Button variant="outline" className="w-full gap-2" asChild>
                            <a href={item.url} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-4 w-4" />
                              Open
                            </a>
                          </Button>
                        </CardContent>
                      )}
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
