import { PdfTopic } from './types';

/**
 * Split extracted PDF text into topics in a deterministic way
 * This ensures the same PDF always produces the same topic structure
 */
export function splitIntoTopics(text: string): PdfTopic[] {
  if (!text || text.trim().length === 0) {
    throw new Error('No text content found in PDF');
  }

  // Clean up the text
  const cleanedText = text
    .replace(/\s+/g, ' ')
    .replace(/\n+/g, '\n')
    .trim();

  // Strategy: Split by common heading patterns in Tamil Nadu textbooks
  // Look for numbered sections, bold headings, or major topic markers
  const topics: PdfTopic[] = [];
  
  // Try to split by numbered sections (e.g., "1.", "2.", "1.1", etc.)
  const sectionPattern = /(?:^|\n)(\d+\.(?:\d+\.)?)\s*([^\n]+)/g;
  const matches = Array.from(cleanedText.matchAll(sectionPattern));

  if (matches.length > 0) {
    // Split by numbered sections
    for (let i = 0; i < matches.length; i++) {
      const match = matches[i];
      const nextMatch = matches[i + 1];
      
      const sectionNumber = match[1];
      const title = match[2].trim();
      
      // Extract content between this section and the next
      const startIndex = match.index! + match[0].length;
      const endIndex = nextMatch ? nextMatch.index! : cleanedText.length;
      const content = cleanedText.substring(startIndex, endIndex).trim();

      if (title && content) {
        topics.push({
          title: `${sectionNumber} ${title}`,
          content: content.substring(0, 5000), // Limit content length
        });
      }
    }
  }

  // If no numbered sections found, split by paragraphs into chunks
  if (topics.length === 0) {
    const paragraphs = cleanedText.split(/\n\n+/);
    const chunkSize = 3; // Group 3 paragraphs per topic
    
    for (let i = 0; i < paragraphs.length; i += chunkSize) {
      const chunk = paragraphs.slice(i, i + chunkSize);
      const content = chunk.join('\n\n').trim();
      
      if (content.length > 100) {
        // Use first sentence or first 50 chars as title
        const firstSentence = content.split(/[.!?]/)[0].trim();
        const title = firstSentence.length > 50 
          ? firstSentence.substring(0, 50) + '...'
          : firstSentence;
        
        topics.push({
          title: title || `Section ${Math.floor(i / chunkSize) + 1}`,
          content: content.substring(0, 5000),
        });
      }
    }
  }

  // Fallback: if still no topics, create one topic with all content
  if (topics.length === 0) {
    topics.push({
      title: 'Lesson Content',
      content: cleanedText.substring(0, 5000),
    });
  }

  return topics;
}
