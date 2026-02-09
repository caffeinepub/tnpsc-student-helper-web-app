import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../../hooks/useActor';
import type { LessonTopic } from '../../backend';
import {
  getLessonTopicsFromCanister,
  getTopicContentFromCanister,
  markTopicCompletedInCanister,
} from './canisterContent';

/**
 * React Query hooks for school-book content operations.
 * Provides data fetching and mutation capabilities for canister-backed lesson content.
 */

export function useGetLessonTopics(bookId: string, lessonId: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<LessonTopic[]>({
    queryKey: ['lessonTopics', bookId, lessonId],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return getLessonTopicsFromCanister(actor, bookId, lessonId);
    },
    enabled: !!actor && !actorFetching && !!bookId && !!lessonId,
    retry: false,
  });
}

export function useGetTopicContent(bookId: string, lessonId: string, topicId: string) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<LessonTopic | null>({
    queryKey: ['topicContent', bookId, lessonId, topicId],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return getTopicContentFromCanister(actor, bookId, lessonId, topicId);
    },
    enabled: !!actor && !actorFetching && !!bookId && !!lessonId && !!topicId,
    retry: false,
  });
}

export function useMarkTopicCompleted() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      bookId,
      lessonId,
      topicId,
    }: {
      bookId: string;
      lessonId: string;
      topicId: string;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return markTopicCompletedInCanister(actor, bookId, lessonId, topicId);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['topicContent', variables.bookId, variables.lessonId, variables.topicId],
      });
      queryClient.invalidateQueries({ queryKey: ['progressMetrics'] });
    },
  });
}
