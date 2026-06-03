import { GoogleGenerativeAI } from '@google/generative-ai';

const DEFAULT_MODEL = 'gemini-2.0-flash';
const DEFAULT_TIMEOUT_MS = 90_000;

function getApiKey() {
  const key = import.meta.env.VITE_GEMINI_API_KEY;
  return typeof key === 'string' ? key.trim() : '';
}

export function getGeminiModelName() {
  const name = import.meta.env.VITE_GEMINI_MODEL;
  return typeof name === 'string' && name.trim() ? name.trim() : DEFAULT_MODEL;
}

/**
 * Sends a single user prompt with an optional system instruction to Gemini.
 * @param {string} userPrompt
 * @param {string} [systemInstruction]
 * @returns {Promise<string>} Normalized plain text from the model
 */
export async function generateFromPrompt(
  userPrompt,
  systemInstruction,
  options = {}
) {
  const apiKey = getApiKey();
  if (!apiKey) {
    throw new Error(
      'API key not configured. Add VITE_GEMINI_API_KEY to your .env.local file.'
    );
  }

  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({
    model: getGeminiModelName(),
    ...(systemInstruction ? { systemInstruction } : {}),
  });

  const generatePromise = model.generateContent(userPrompt);
  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => {
      reject(
        new Error(
          'Request timed out. Try shorter text or check your connection.'
        )
      );
    }, timeoutMs);
  });

  const result = await Promise.race([generatePromise, timeoutPromise]);
  const text = result.response?.text?.();

  if (!text || typeof text !== 'string' || !text.trim()) {
    throw new Error('The model returned an empty response. Please try again.');
  }

  return text.trim();
}
