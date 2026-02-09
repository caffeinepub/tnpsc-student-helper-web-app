import { useState } from 'react';
import { useGetStudyPlan, useDeletePlanEntry } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Plus, Calendar, Trash2, Edit } from 'lucide-react';
import { format } from 'date-fns';
import { TopicStatus, type StudyPlanEntry } from '../backend';
import RequireSignIn from '../components/auth/RequireSignIn';
import PlanEntryDialog from '../components/study-plan/PlanEntryDialog';
import { toast } from 'sonner';

export default function StudyPlanPage() {
  const { data: studyPlan = [] } = useGetStudyPlan();
  const deletePlanEntry = useDeletePlanEntry();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<StudyPlanEntry | null>(null);

  const handleDelete = async (id: bigint) => {
    try {
      await deletePlanEntry.mutateAsync(id);
      toast.success('Plan entry deleted');
    } catch (error) {
      toast.error('Failed to delete entry');
    }
  };

  const handleEdit = (entry: StudyPlanEntry) => {
    setEditingEntry(entry);
    setDialogOpen(true);
  };

  const handleDialogClose = () => {
    setDialogOpen(false);
    setEditingEntry(null);
  };

  const getStatusBadge = (status: TopicStatus) => {
    switch (status) {
      case TopicStatus.completed:
        return <Badge className="bg-green-600">Completed</Badge>;
      case TopicStatus.inProgress:
        return <Badge className="bg-amber-600">In Progress</Badge>;
      default:
        return <Badge variant="outline">Not Started</Badge>;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Study Plan</h1>
          <p className="text-muted-foreground">Create and manage your personalized study schedule</p>
        </div>
        <Button onClick={() => setDialogOpen(true)} className="gap-2">
          <Plus className="h-4 w-4" />
          Add Entry
        </Button>
      </div>

      <RequireSignIn message="Sign in to create and manage your study plan.">
        {studyPlan.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Calendar className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
              <p className="text-muted-foreground mb-4">Your study plan is empty.</p>
              <Button onClick={() => setDialogOpen(true)} className="gap-2">
                <Plus className="h-4 w-4" />
                Create Your First Entry
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {studyPlan
              .sort((a, b) => Number(b.date - a.date))
              .map((entry) => (
                <Card key={Number(entry.id)}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <CardTitle>{entry.topic}</CardTitle>
                          {getStatusBadge(entry.status)}
                        </div>
                        <CardDescription className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          {format(new Date(Number(entry.date) / 1000000), 'PPP')}
                        </CardDescription>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="icon" onClick={() => handleEdit(entry)}>
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(entry.id)}
                          disabled={deletePlanEntry.isPending}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  {entry.notes && (
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{entry.notes}</p>
                    </CardContent>
                  )}
                </Card>
              ))}
          </div>
        )}
      </RequireSignIn>

      <PlanEntryDialog open={dialogOpen} onOpenChange={handleDialogClose} editingEntry={editingEntry} />
    </div>
  );
}
