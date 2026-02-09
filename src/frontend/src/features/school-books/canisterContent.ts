import type { backendInterface } from '../../backend';
import type { LessonTopic } from '../../backend';

/**
 * Service layer for canister-backed school-book content operations.
 * Wraps actor calls for lesson topics, content retrieval, and completion tracking.
 */

export async function getLessonTopicsFromCanister(
  actor: backendInterface,
  bookId: string,
  lessonId: string
): Promise<LessonTopic[]> {
  try {
    return await actor.getLessonTopics(bookId, lessonId);
  } catch (error) {
    // Return empty array if content not found in canister
    console.warn(`No canister content for ${bookId}/${lessonId}:`, error);
    return [];
  }
}

export async function getTopicContentFromCanister(
  actor: backendInterface,
  bookId: string,
  lessonId: string,
  topicId: string
): Promise<LessonTopic | null> {
  try {
    return await actor.getTopicContent(bookId, lessonId, topicId);
  } catch (error) {
    console.warn(`No canister content for topic ${topicId}:`, error);
    return null;
  }
}

export async function markTopicCompletedInCanister(
  actor: backendInterface,
  bookId: string,
  lessonId: string,
  topicId: string
): Promise<void> {
  try {
    await actor.markTopicCompleted(bookId, lessonId, topicId);
  } catch (error) {
    console.error('Failed to mark topic completed:', error);
    throw error;
  }
}

export async function uploadExtractedTopicsToCanister(
  actor: backendInterface,
  bookId: string,
  lessonId: string,
  topics: LessonTopic[]
): Promise<void> {
  try {
    await actor.uploadExtractedTopics(bookId, lessonId, topics);
  } catch (error) {
    // Log but don't throw - this is best-effort persistence
    console.warn('Failed to upload extracted topics to canister:', error);
  }
}
