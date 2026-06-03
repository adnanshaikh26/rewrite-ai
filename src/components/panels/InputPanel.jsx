import { useState } from 'react';
import { MAX_INPUT_CHARS } from '../../constants/limits.js';
import { MODE_LIST } from '../../constants/modes.js';
import { useTextStats } from '../../hooks/useTextStats.js';
import PrimaryButton from '../controls/PrimaryButton.jsx';
import TextArea from '../editor/TextArea.jsx';
import TextCounter from '../editor/TextCounter.jsx';
import Button from '../ui/Button.jsx';
import PanelHeader from './PanelHeader.jsx';

export default function InputPanel() {
  const [inputText, setInputText] = useState('');
  const { words, characters } = useTextStats(inputText);

  const handleClear = () => setInputText('');

  return (
    <section className="panel-card flex min-h-[360px] flex-col md:min-h-[520px]">
      <PanelHeader title="Your text" badge="Input" />
      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="flex flex-wrap gap-1.5">
          {MODE_LIST.map((mode) => (
            <span
              key={mode.id}
              className="rounded-md bg-surface-muted px-2 py-1 text-xs font-medium text-secondary"
            >
              {mode.label}
            </span>
          ))}
        </div>
        <TextArea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          maxLength={MAX_INPUT_CHARS}
          label="Your text"
        />
        <div className="flex flex-col gap-3 border-t border-[var(--border-default)] pt-3 sm:flex-row sm:items-center sm:justify-between">
          <TextCounter
            words={words}
            characters={characters}
            maxChars={MAX_INPUT_CHARS}
          />
          <div className="flex gap-2">
            <Button variant="ghost" size="sm" onClick={handleClear} disabled={!inputText}>
              Clear
            </Button>
            <PrimaryButton disabled={!inputText.trim()}>
              Rewrite
            </PrimaryButton>
          </div>
        </div>
      </div>
    </section>
  );
}
