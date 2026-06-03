export const MODES = {
  PARAPHRASE: 'paraphrase',
  GRAMMAR: 'grammar',
  TONE: 'tone',
  SHORTEN: 'shorten',
  EXPAND: 'expand',
};

export const MODE_LIST = [
  { id: MODES.PARAPHRASE, label: 'Paraphrase' },
  { id: MODES.GRAMMAR, label: 'Grammar' },
  { id: MODES.TONE, label: 'Tone' },
  { id: MODES.SHORTEN, label: 'Shorten' },
  { id: MODES.EXPAND, label: 'Expand' },
];

export const DEFAULT_MODE = MODES.PARAPHRASE;
