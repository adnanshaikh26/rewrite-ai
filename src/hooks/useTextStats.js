import { useMemo } from 'react';
import { getTextStats } from '../utils/textStats.js';

export function useTextStats(text) {
  return useMemo(() => getTextStats(text), [text]);
}
