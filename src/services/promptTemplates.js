import { MODES } from '../constants/modes.js';
import { TONE_LIST } from '../constants/tones.js';

function getToneLabel(toneId) {
  return TONE_LIST.find((t) => t.id === toneId)?.label ?? toneId;
}

/**
 * System instruction shared by all rewrite modes.
 */
export function buildSystemInstruction() {
  return `You are RewriteAI, a professional writing assistant.

Output rules (strict):
- Return ONLY the rewritten or transformed text.
- Do not add a title, preamble, postscript, or phrases like "Here is" or "Sure".
- Do not wrap the entire response in quotation marks unless the input was only a short quoted fragment.
- Preserve paragraph breaks (blank lines) where appropriate.
- Keep the same language as the input unless the user explicitly asks otherwise.`;
}

/**
 * Builds the user message for the given mode and input text.
 * @param {{ mode: string, tone: string, text: string }} params
 */
export function buildUserPrompt({ mode, tone, text }) {
  const toneLabel = getToneLabel(tone);

  switch (mode) {
    case MODES.PARAPHRASE:
      return `Paraphrase the following text. Keep the same meaning and approximate length. Improve clarity and flow where it helps.

Text:
"""
${text}
"""`;

    case MODES.GRAMMAR:
      return `Correct grammar, spelling, and punctuation in the following text. Fix awkward phrasing lightly but do not change meaning or tone.

Text:
"""
${text}
"""`;

    case MODES.TONE:
      return `Rewrite the following text in a ${toneLabel} tone. Preserve the core meaning and important details. Adjust word choice and sentence style to match the tone.

Text:
"""
${text}
"""`;

    case MODES.SHORTEN:
      return `Shorten the following text. Remove redundancy and tighten wording while keeping the essential meaning and key facts.

Text:
"""
${text}
"""`;

    case MODES.EXPAND:
      return `Expand the following text with useful detail, clearer explanations, or smoother transitions. Do not invent facts, names, numbers, or events that are not implied by the original. Stay on topic.

Text:
"""
${text}
"""`;

    default:
      return `Improve the following text.

Text:
"""
${text}
"""`;
  }
}
