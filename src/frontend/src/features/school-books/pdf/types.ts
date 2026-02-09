export interface PdfTopic {
  title: string;
  content: string;
}

export interface Lesson8PdfData {
  topics: PdfTopic[];
  timestamp: number;
  source: string;
}
