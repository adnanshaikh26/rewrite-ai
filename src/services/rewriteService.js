import { generateFromPrompt } from './geminiClient.js';
import { buildSystemInstruction, buildUserPrompt } from './promptTemplates.js';

function normalizeModelOutput(text) {
  let t = text.trim();

  if (t.startsWith('```')) {
    const lines = t.split('\n');
    const last = lines[lines.length - 1]?.trim();
    if (lines.length >= 2 && last === '```') {
      lines.shift();
      lines.pop();
      t = lines.join('\n').trim();
    }
  }

  return t;
}

/**
 * Runs a rewrite against Gemini.
 * @param {{ text: string, mode: string, tone: string }} params
 * @returns {Promise<{ ok: true, data: string } | { ok: false, error: Error }>}
 */
export async function rewriteText({ text, mode, tone }) {
  try {
    const systemInstruction = buildSystemInstruction();
    const userPrompt = buildUserPrompt({ mode, tone, text });
    const raw = await generateFromPrompt(userPrompt, systemInstruction);
    const data = normalizeModelOutput(raw);
    return { ok: true, data };
  } catch (error) {
    return {
      ok: false,
      error: error instanceof Error ? error : new Error(String(error)),
    };
  }
}
