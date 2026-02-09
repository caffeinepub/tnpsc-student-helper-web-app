/**
 * Load and extract text from a PDF file using pdfjs-dist from CDN
 * This runs entirely in the browser without backend involvement
 */

// Type definitions for PDF.js loaded from CDN
interface PdfJsLib {
  GlobalWorkerOptions: {
    workerSrc: string;
  };
  getDocument: (params: { data: ArrayBuffer }) => {
    promise: Promise<PdfDocument>;
  };
}

interface PdfDocument {
  numPages: number;
  getPage: (pageNum: number) => Promise<PdfPage>;
}

interface PdfPage {
  getTextContent: () => Promise<TextContent>;
}

interface TextContent {
  items: Array<{ str?: string }>;
}

declare global {
  interface Window {
    pdfjsLib?: PdfJsLib;
  }
}

let pdfjsLibLoaded = false;

async function loadPdfJsLibrary(): Promise<PdfJsLib> {
  // If already loaded, return it
  if (window.pdfjsLib) {
    return window.pdfjsLib;
  }

  // If currently loading, wait for it
  if (pdfjsLibLoaded) {
    return new Promise((resolve) => {
      const checkInterval = setInterval(() => {
        if (window.pdfjsLib) {
          clearInterval(checkInterval);
          resolve(window.pdfjsLib!);
        }
      }, 100);
    });
  }

  pdfjsLibLoaded = true;

  // Load PDF.js from CDN
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.0.379/pdf.min.mjs';
    script.type = 'module';
    
    script.onload = () => {
      // Wait a bit for the library to initialize
      setTimeout(() => {
        if (window.pdfjsLib) {
          // Set worker source
          window.pdfjsLib.GlobalWorkerOptions.workerSrc = 
            'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/4.0.379/pdf.worker.min.mjs';
          resolve(window.pdfjsLib);
        } else {
          reject(new Error('PDF.js library failed to initialize'));
        }
      }, 100);
    };

    script.onerror = () => {
      pdfjsLibLoaded = false;
      reject(new Error('Failed to load PDF.js library from CDN'));
    };

    document.head.appendChild(script);
  });
}

export async function loadPdfText(arrayBuffer: ArrayBuffer): Promise<string> {
  try {
    // Load PDF.js library
    const pdfjsLib = await loadPdfJsLibrary();

    // Load the PDF document
    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;

    const textParts: string[] = [];

    // Extract text from each page
    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const textContent = await page.getTextContent();
      
      // Combine text items from the page
      const pageText = textContent.items
        .map((item) => {
          if (item.str) {
            return item.str;
          }
          return '';
        })
        .join(' ');
      
      textParts.push(pageText);
    }

    return textParts.join('\n\n');
  } catch (error) {
    console.error('Error loading PDF text:', error);
    throw new Error('Failed to extract text from PDF. Please ensure the file is a valid PDF.');
  }
}
