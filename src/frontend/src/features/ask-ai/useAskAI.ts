import { useMutation } from '@tanstack/react-query';
import { useActor } from '../../hooks/useActor';

/**
 * Hook for invoking the Ask AI backend stub.
 * Returns a deterministic placeholder response until RAG is implemented.
 */

export function useAskAI() {
  const { actor } = useActor();

  return useMutation({
    mutationFn: async (contextText: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.askAI(contextText);
    },
  });
}

/**
 * Plain function wrapper for programmatic Ask AI invocation.
 * Can be used outside React components if needed.
 */
export async function askAI(actor: any, contextText: string): Promise<string> {
  if (!actor) throw new Error('Actor not available');
  return actor.askAI(contextText);
}
