import { useState, useEffect } from 'react';
import { PdfTopic, Lesson8PdfData } from './pdf/types';
import { loadPdfText } from './pdf/loadPdfText';
import { splitIntoTopics } from './pdf/splitIntoTopics';
import { saveLesson8Topics, loadLesson8Topics, clearLesson8Topics } from './pdf/lesson8Storage';
import { useActor } from '../../hooks/useActor';
import { uploadExtractedTopicsToCanister } from './canisterContent';

interface UseLesson8PdfTopicsResult {
  topics: PdfTopic[] | null;
  isLoading: boolean;
  error: string | null;
  loadFromFile: (file: File) => Promise<void>;
  reset: () => void;
}

export function useLesson8PdfTopics(): UseLesson8PdfTopicsResult {
  const [topics, setTopics] = useState<PdfTopic[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { actor } = useActor();

  // Load from storage on mount
  useEffect(() => {
    const stored = loadLesson8Topics();
    if (stored) {
      setTopics(stored.topics);
    }
    setIsLoading(false);
  }, []);

  const loadFromFile = async (file: File) => {
    setIsLoading(true);
    setError(null);

    try {
      // Validate file type
      if (file.type !== 'application/pdf') {
        throw new Error('Please select a valid PDF file');
      }

      // Read file as ArrayBuffer
      const arrayBuffer = await file.arrayBuffer();

      // Extract text from PDF
      const text = await loadPdfText(arrayBuffer);

      // Split into topics
      const extractedTopics = splitIntoTopics(text);

      if (extractedTopics.length === 0) {
        throw new Error('No topics could be extracted from the PDF');
      }

      // Save to storage
      const data: Lesson8PdfData = {
        topics: extractedTopics,
        timestamp: Date.now(),
        source: file.name,
      };
      saveLesson8Topics(data);

      setTopics(extractedTopics);
      setIsLoading(false);

      // Best-effort persistence to canister (non-blocking)
      if (actor) {
        uploadExtractedTopicsToCanister(actor, 'tn-10-history', 'lesson-8', extractedTopics).catch(
          (err) => {
            console.warn('Could not persist to canister (continuing with local storage):', err);
          }
        );
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to process PDF';
      setError(errorMessage);
      setIsLoading(false);
      throw err;
    }
  };

  const reset = () => {
    clearLesson8Topics();
    setTopics(null);
    setError(null);
  };

  return {
    topics,
    isLoading,
    error,
    loadFromFile,
    reset,
  };
}
