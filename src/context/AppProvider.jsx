import { useCallback, useMemo, useState } from 'react';
import { MAX_INPUT_CHARS, MIN_INPUT_CHARS } from '../constants/limits.js';
import { DEFAULT_MODE } from '../constants/modes.js';
import { DEFAULT_TONE } from '../constants/tones.js';
import { STATUS } from '../constants/status.js';
import { rewriteText } from '../services/rewriteService.js';
import { formatError } from '../utils/formatError.js';
import { AppContext } from './appContext.js';

export function AppProvider({ children }) {
  const [inputText, setInputText] = useState('');
  const [outputText, setOutputText] = useState('');
  const [mode, setMode] = useState(DEFAULT_MODE);
  const [tone, setTone] = useState(DEFAULT_TONE);
  const [status, setStatus] = useState(STATUS.IDLE);
  const [error, setError] = useState(null);

  const resetError = useCallback(() => setError(null), []);

  const clearAll = useCallback(() => {
    setInputText('');
    setOutputText('');
    setError(null);
    setStatus(STATUS.IDLE);
  }, []);

  const runRewrite = useCallback(async () => {
    const trimmed = inputText.trim();

    if (!trimmed || trimmed.length < MIN_INPUT_CHARS) {
      setError('Please enter some text to rewrite.');
      setStatus(STATUS.ERROR);
      return;
    }

    if (inputText.length > MAX_INPUT_CHARS) {
      setError(
        `Text exceeds the ${MAX_INPUT_CHARS.toLocaleString()} character limit.`
      );
      setStatus(STATUS.ERROR);
      return;
    }

    setStatus(STATUS.LOADING);
    setError(null);

    const result = await rewriteText({
      text: trimmed,
      mode,
      tone,
    });

    if (result.ok) {
      setOutputText(result.data);
      setStatus(STATUS.SUCCESS);
    } else {
      setError(formatError(result.error));
      setStatus(STATUS.ERROR);
    }
  }, [inputText, mode, tone]);

  const isLoading = status === STATUS.LOADING;
  const canRewrite = Boolean(inputText.trim()) && !isLoading;

  const value = useMemo(
    () => ({
      inputText,
      outputText,
      mode,
      tone,
      status,
      error,
      isLoading,
      canRewrite,
      setInputText,
      setOutputText,
      setMode,
      setTone,
      setStatus,
      runRewrite,
      clearAll,
      resetError,
    }),
    [
      inputText,
      outputText,
      mode,
      tone,
      status,
      error,
      isLoading,
      canRewrite,
      runRewrite,
      clearAll,
      resetError,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
