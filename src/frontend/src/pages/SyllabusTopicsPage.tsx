import { useState, useMemo } from 'react';
import { useGetTopics, useGetTopicStatus, useUpdateTopicStatus } from '../hooks/useQueries';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, CheckCircle2, Circle, Clock } from 'lucide-react';
import { TopicStatus } from '../backend';
import { syllabusData } from '../data/syllabus';
import RequireSignIn from '../components/auth/RequireSignIn';
import { toast } from 'sonner';

export default function SyllabusTopicsPage() {
  const { identity } = useInternetIdentity();
  const { data: topics = [] } = useGetTopics();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const categories = useMemo(() => {
    const cats = new Set(syllabusData.map((item) => item.category));
    return Array.from(cats);
  }, []);

  const filteredTopics = useMemo(() => {
    return syllabusData.filter((item) => {
      const matchesSearch =
        item.topic.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, filterCategory]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Syllabus & Topics</h1>
        <p className="text-muted-foreground">Explore TNPSC exam topics and track your progress</p>
      </div>

      <div className="mb-6 flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search topics..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Filter by category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories.map((cat) => (
              <SelectItem key={cat} value={cat}>
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-6">
        {categories.map((category) => {
          const categoryTopics = filteredTopics.filter((item) => item.category === category);
          if (categoryTopics.length === 0) return null;

          return (
            <Card key={category}>
              <CardHeader>
                <CardTitle>{category}</CardTitle>
                <CardDescription>{categoryTopics.length} topics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {categoryTopics.map((item) => (
                    <TopicItem key={item.id} topic={item.topic} isAuthenticated={!!identity} />
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}

        {filteredTopics.length === 0 && (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              No topics found matching your search.
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

function TopicItem({ topic, isAuthenticated }: { topic: string; isAuthenticated: boolean }) {
  const { data: statusData } = useGetTopicStatus(topic);
  const updateStatus = useUpdateTopicStatus();

  const status = statusData?.status || TopicStatus.notStarted;

  const handleStatusChange = async (newStatus: TopicStatus) => {
    if (!isAuthenticated) {
      toast.error('Please sign in to update topic status');
      return;
    }

    try {
      await updateStatus.mutateAsync({ topic, status: newStatus });
      toast.success('Topic status updated');
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const getStatusIcon = () => {
    switch (status) {
      case TopicStatus.completed:
        return <CheckCircle2 className="h-5 w-5 text-green-600" />;
      case TopicStatus.inProgress:
        return <Clock className="h-5 w-5 text-amber-600" />;
      default:
        return <Circle className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getStatusBadge = () => {
    switch (status) {
      case TopicStatus.completed:
        return <Badge variant="default" className="bg-green-600">Completed</Badge>;
      case TopicStatus.inProgress:
        return <Badge variant="default" className="bg-amber-600">In Progress</Badge>;
      default:
        return <Badge variant="outline">Not Started</Badge>;
    }
  };

  return (
    <div className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors">
      <div className="flex items-center gap-3">
        {getStatusIcon()}
        <span className="font-medium">{topic}</span>
      </div>
      <div className="flex items-center gap-2">
        {getStatusBadge()}
        {isAuthenticated && (
          <Select
            value={status}
            onValueChange={(value) => handleStatusChange(value as TopicStatus)}
            disabled={updateStatus.isPending}
          >
            <SelectTrigger className="w-32 h-8 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={TopicStatus.notStarted}>Not Started</SelectItem>
              <SelectItem value={TopicStatus.inProgress}>In Progress</SelectItem>
              <SelectItem value={TopicStatus.completed}>Completed</SelectItem>
            </SelectContent>
          </Select>
        )}
      </div>
    </div>
  );
}
