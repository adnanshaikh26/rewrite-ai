import { useApp } from './useApp.js';

/**
 * Exposes the Gemini-backed rewrite flow from app context.
 * Use from any component under AppProvider.
 */
export function useRewrite() {
  const { runRewrite, isLoading, canRewrite, error, outputText, mode, tone } =
    useApp();

  return {
    runRewrite,
    isLoading,
    canRewrite,
    error,
    outputText,
    mode,
    tone,
  };
}
