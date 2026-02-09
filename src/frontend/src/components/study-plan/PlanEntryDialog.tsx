import { useState, useEffect } from 'react';
import { useAddPlanEntry, useUpdatePlanEntry } from '../../hooks/useQueries';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import { TopicStatus, type StudyPlanEntry } from '../../backend';
import { toast } from 'sonner';

interface PlanEntryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingEntry?: StudyPlanEntry | null;
}

export default function PlanEntryDialog({ open, onOpenChange, editingEntry }: PlanEntryDialogProps) {
  const addPlanEntry = useAddPlanEntry();
  const updatePlanEntry = useUpdatePlanEntry();
  const [date, setDate] = useState<Date>(new Date());
  const [topic, setTopic] = useState('');
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState<TopicStatus>(TopicStatus.notStarted);

  useEffect(() => {
    if (editingEntry) {
      setDate(new Date(Number(editingEntry.date) / 1000000));
      setTopic(editingEntry.topic);
      setNotes(editingEntry.notes);
      setStatus(editingEntry.status);
    } else {
      setDate(new Date());
      setTopic('');
      setNotes('');
      setStatus(TopicStatus.notStarted);
    }
  }, [editingEntry, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    try {
      const dateNanos = BigInt(date.getTime()) * BigInt(1000000);

      if (editingEntry) {
        await updatePlanEntry.mutateAsync({
          id: editingEntry.id,
          date: dateNanos,
          topic: topic.trim(),
          notes: notes.trim(),
          status,
        });
        toast.success('Plan entry updated');
      } else {
        await addPlanEntry.mutateAsync({
          date: dateNanos,
          topic: topic.trim(),
          notes: notes.trim(),
        });
        toast.success('Plan entry added');
      }

      onOpenChange(false);
    } catch (error) {
      toast.error(editingEntry ? 'Failed to update entry' : 'Failed to add entry');
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{editingEntry ? 'Edit Plan Entry' : 'Add Plan Entry'}</DialogTitle>
          <DialogDescription>
            {editingEntry ? 'Update your study plan entry' : 'Create a new study plan entry'}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="date">Date *</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start text-left font-normal">
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {format(date, 'PPP')}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar mode="single" selected={date} onSelect={(d) => d && setDate(d)} initialFocus />
                </PopoverContent>
              </Popover>
            </div>

            <div className="space-y-2">
              <Label htmlFor="topic">Topic *</Label>
              <Input
                id="topic"
                placeholder="e.g., Tamil Nadu History"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                required
              />
            </div>

            {editingEntry && (
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select value={status} onValueChange={(value) => setStatus(value as TopicStatus)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value={TopicStatus.notStarted}>Not Started</SelectItem>
                    <SelectItem value={TopicStatus.inProgress}>In Progress</SelectItem>
                    <SelectItem value={TopicStatus.completed}>Completed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                placeholder="Add any notes or details..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={!topic.trim() || addPlanEntry.isPending || updatePlanEntry.isPending}
            >
              {addPlanEntry.isPending || updatePlanEntry.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : editingEntry ? (
                'Update'
              ) : (
                'Add'
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
