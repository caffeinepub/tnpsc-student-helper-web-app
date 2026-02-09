import { useState, useEffect, useCallback, RefObject } from 'react';

/**
 * Hook for capturing text selection within a container element.
 * Does not interfere with normal copy behavior.
 */

interface UseSelectionCaptureOptions {
  containerRef: RefObject<HTMLElement | null>;
  onSelectionChange?: (selectedText: string) => void;
}

export function useSelectionCapture({ containerRef, onSelectionChange }: UseSelectionCaptureOptions) {
  const [selectedText, setSelectedText] = useState<string>('');

  const handleSelectionChange = useCallback(() => {
    const selection = window.getSelection();
    if (!selection || selection.rangeCount === 0) {
      setSelectedText('');
      return;
    }

    const range = selection.getRangeAt(0);
    const container = containerRef.current;

    // Check if selection is within our container
    if (container && container.contains(range.commonAncestorContainer)) {
      const text = selection.toString().trim();
      setSelectedText(text);
      if (text && onSelectionChange) {
        onSelectionChange(text);
      }
    } else {
      setSelectedText('');
    }
  }, [containerRef, onSelectionChange]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Listen for selection changes
    document.addEventListener('selectionchange', handleSelectionChange);
    container.addEventListener('mouseup', handleSelectionChange);
    container.addEventListener('keyup', handleSelectionChange);

    return () => {
      document.removeEventListener('selectionchange', handleSelectionChange);
      container.removeEventListener('mouseup', handleSelectionChange);
      container.removeEventListener('keyup', handleSelectionChange);
    };
  }, [containerRef, handleSelectionChange]);

  return {
    selectedText,
    hasSelection: selectedText.length > 0,
  };
}
