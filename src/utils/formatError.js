export function formatError(error) {
  if (!error) return 'An unexpected error occurred. Please try again.';

  const message = error.message || String(error);

  if (message.includes('401') || message.includes('403')) {
    return 'Invalid API key. Check your .env.local configuration.';
  }
  if (message.includes('429')) {
    return 'Rate limit reached. Please wait a moment and try again.';
  }
  if (message.includes('network') || message.includes('fetch')) {
    return 'Network error. Check your connection and try again.';
  }
  if (message.toLowerCase().includes('api key')) {
    return message;
  }
  if (message.includes('[GoogleGenerativeAI Error]')) {
    return message.replace(/^\[GoogleGenerativeAI Error\]:\s*/i, '');
  }

  return message;
}
