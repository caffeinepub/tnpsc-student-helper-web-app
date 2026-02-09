import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { UserProfile, TopicStatus, StudyPlanEntry, Question, ScoreEntry } from '../backend';

// User Profile Queries
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// Topics Queries
export function useGetTopics() {
  const { actor, isFetching } = useActor();

  return useQuery<string[]>({
    queryKey: ['topics'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getTopics();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetTopicStatus(topic: string) {
  const { actor, isFetching } = useActor();

  return useQuery<{ status: TopicStatus }>({
    queryKey: ['topicStatus', topic],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getTopicStatus(topic);
    },
    enabled: !!actor && !isFetching && !!topic,
  });
}

export function useUpdateTopicStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ topic, status }: { topic: string; status: TopicStatus }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateTopicStatus(topic, status);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['topicStatus', variables.topic] });
      queryClient.invalidateQueries({ queryKey: ['progressMetrics'] });
    },
  });
}

// Resources Queries
export function useGetResources() {
  const { actor, isFetching } = useActor();

  return useQuery<string[]>({
    queryKey: ['resources'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getResources();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetBookmarkedResources() {
  const { actor, isFetching } = useActor();

  return useQuery<string[]>({
    queryKey: ['bookmarkedResources'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getBookmarkedResources();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddBookmark() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (resource: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addBookmark(resource);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookmarkedResources'] });
    },
  });
}

export function useRemoveBookmark() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (resource: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.removeBookmark(resource);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['bookmarkedResources'] });
    },
  });
}

// Study Plan Queries
export function useGetStudyPlan() {
  const { actor, isFetching } = useActor();

  return useQuery<StudyPlanEntry[]>({
    queryKey: ['studyPlan'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getUserStudyPlan();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddPlanEntry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      date,
      topic,
      notes,
    }: {
      date: bigint;
      topic: string;
      notes: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addPlanEntry(date, topic, notes);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['studyPlan'] });
      queryClient.invalidateQueries({ queryKey: ['progressMetrics'] });
    },
  });
}

export function useUpdatePlanEntry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (entry: StudyPlanEntry) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updatePlanEntry(entry.id, entry);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['studyPlan'] });
      queryClient.invalidateQueries({ queryKey: ['progressMetrics'] });
    },
  });
}

export function useDeletePlanEntry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error('Actor not available');
      return actor.deletePlanEntry(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['studyPlan'] });
      queryClient.invalidateQueries({ queryKey: ['progressMetrics'] });
    },
  });
}

// Quiz Queries
export function useGetQuizHistory() {
  const { actor, isFetching } = useActor();

  return useQuery<ScoreEntry[]>({
    queryKey: ['quizHistory'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getQuizHistory();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddQuizAttempt() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      questions,
      correctAnswers,
    }: {
      questions: Question[];
      correctAnswers: bigint;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addQuizAttempt(questions, correctAnswers);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quizHistory'] });
      queryClient.invalidateQueries({ queryKey: ['progressMetrics'] });
    },
  });
}

// Progress Metrics
export function useGetProgressMetrics() {
  const { actor, isFetching } = useActor();

  return useQuery<{
    completedTopicsCount: bigint;
    totalTopics: bigint;
    planCompletionRate: number;
    recentQuizScores: bigint[];
  }>({
    queryKey: ['progressMetrics'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getProgressMetrics();
    },
    enabled: !!actor && !isFetching,
  });
}

// Re-export school-book content hooks for convenience
export { useGetLessonTopics, useGetTopicContent, useMarkTopicCompleted } from '../features/school-books/useSchoolBookContent';
export { useAskAI } from '../features/ask-ai/useAskAI';
