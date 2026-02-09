import { useGetBookmarkedResources } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, BookmarkX } from 'lucide-react';
import { resourcesData } from '../data/resources';
import RequireSignIn from '../components/auth/RequireSignIn';

export default function SavedResourcesPage() {
  const { data: bookmarkedResources = [] } = useGetBookmarkedResources();

  const savedResources = resourcesData.filter((resource) => bookmarkedResources.includes(resource.id));

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Saved Resources</h1>
        <p className="text-muted-foreground">Quick access to your bookmarked study materials</p>
      </div>

      <RequireSignIn message="Sign in to view and manage your saved resources.">
        {savedResources.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <BookmarkX className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground">You haven't saved any resources yet.</p>
              <p className="text-sm text-muted-foreground mt-2">
                Browse the Resources section and bookmark materials you want to save.
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {savedResources.map((resource) => (
              <Card key={resource.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="mb-2">{resource.title}</CardTitle>
                  <Badge variant="secondary" className="w-fit">
                    {resource.type}
                  </Badge>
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
            ))}
          </div>
        )}
      </RequireSignIn>
    </div>
  );
}
