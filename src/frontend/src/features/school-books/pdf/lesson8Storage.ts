import { Lesson8PdfData } from './types';

const STORAGE_KEY = 'tn-10-history-lesson-8-pdf';

export function saveLesson8Topics(data: Lesson8PdfData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save lesson 8 topics:', error);
    throw new Error('Failed to save PDF data. Storage may be full.');
  }
}

export function loadLesson8Topics(): Lesson8PdfData | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    
    const data = JSON.parse(stored) as Lesson8PdfData;
    
    // Validate the structure
    if (!data.topics || !Array.isArray(data.topics) || data.topics.length === 0) {
      return null;
    }
    
    return data;
  } catch (error) {
    console.error('Failed to load lesson 8 topics:', error);
    return null;
  }
}

export function clearLesson8Topics(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear lesson 8 topics:', error);
  }
}
