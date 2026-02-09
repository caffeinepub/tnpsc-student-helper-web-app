import { useState, useMemo } from 'react';
import { useGetResources, useGetBookmarkedResources, useAddBookmark, useRemoveBookmark } from '../hooks/useQueries';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Bookmark, BookmarkCheck, ExternalLink } from 'lucide-react';
import { resourcesData } from '../data/resources';
import { toast } from 'sonner';

export default function ResourcesPage() {
  const { identity } = useInternetIdentity();
  const { data: resources = [] } = useGetResources();
  const { data: bookmarkedResources = [] } = useGetBookmarkedResources();
  const addBookmark = useAddBookmark();
  const removeBookmark = useRemoveBookmark();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredResources = useMemo(() => {
    return resourcesData.filter(
      (resource) =>
        resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        resource.type.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handleBookmarkToggle = async (resourceId: string) => {
    if (!identity) {
      toast.error('Please sign in to bookmark resources');
      return;
    }

    const isBookmarked = bookmarkedResources.includes(resourceId);

    try {
      if (isBookmarked) {
        await removeBookmark.mutateAsync(resourceId);
        toast.success('Bookmark removed');
      } else {
        await addBookmark.mutateAsync(resourceId);
        toast.success('Resource bookmarked');
      }
    } catch (error: any) {
      if (error.message?.includes('already bookmarked')) {
        toast.error('Resource is already bookmarked');
      } else {
        toast.error(isBookmarked ? 'Failed to remove bookmark' : 'Failed to bookmark resource');
      }
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Study Resources</h1>
        <p className="text-muted-foreground">Access curated materials for TNPSC exam preparation</p>
      </div>

      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search resources..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {filteredResources.map((resource) => {
          const isBookmarked = bookmarkedResources.includes(resource.id);
          return (
            <Card key={resource.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="mb-2">{resource.title}</CardTitle>
                    <Badge variant="secondary" className="mb-2">
                      {resource.type}
                    </Badge>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleBookmarkToggle(resource.id)}
                    disabled={addBookmark.isPending || removeBookmark.isPending}
                  >
                    {isBookmarked ? (
                      <BookmarkCheck className="h-5 w-5 text-amber-600" />
                    ) : (
                      <Bookmark className="h-5 w-5" />
                    )}
                  </Button>
                </div>
                <CardDescription>{resource.description}</CardDescription>
              </CardHeader>
              <CardContent>
                {resource.url && (
                  <a href={resource.url} target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="w-full gap-2">
                      <ExternalLink className="h-4 w-4" />
                      Open Resource
                    </Button>
                  </a>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredResources.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center text-muted-foreground">
            No resources found matching your search.
          </CardContent>
        </Card>
      )}
    </div>
  );
}
