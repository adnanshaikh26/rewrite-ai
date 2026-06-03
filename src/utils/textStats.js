export function getTextStats(text) {
  const trimmed = text.trim();
  const characters = text.length;
  const words = trimmed ? trimmed.split(/\s+/).filter(Boolean).length : 0;
  return { words, characters };
}
