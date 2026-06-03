import { useEffect } from 'react';
import { useApp } from './useApp.js';

export function useRewriteShortcut() {
  const { runRewrite, canRewrite } = useApp();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && canRewrite) {
        e.preventDefault();
        runRewrite();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [runRewrite, canRewrite]);
}
