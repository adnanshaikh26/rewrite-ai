import { MAX_INPUT_CHARS } from '../../constants/limits.js';
import { useApp } from '../../hooks/useApp.js';
import { useTextStats } from '../../hooks/useTextStats.js';
import ActionToolbar from '../controls/ActionToolbar.jsx';
import ModeTabs from '../controls/ModeTabs.jsx';
import ToneSelector from '../controls/ToneSelector.jsx';
import TextArea from '../editor/TextArea.jsx';
import TextCounter from '../editor/TextCounter.jsx';
import PanelHeader from './PanelHeader.jsx';

export default function InputPanel() {
  const { inputText, setInputText, isLoading } = useApp();
  const { words, characters } = useTextStats(inputText);

  return (
    <section className="panel-card flex min-h-[360px] flex-col md:min-h-[520px]">
      <PanelHeader title="Your text" badge="Input" />
      <div className="flex flex-1 flex-col gap-4 p-4 sm:p-5">
        <ModeTabs />
        <ToneSelector />
        <TextArea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          maxLength={MAX_INPUT_CHARS}
          disabled={isLoading}
          label="Your text"
        />
        <div className="flex flex-col gap-3 border-t border-[var(--border-default)] pt-3 sm:flex-row sm:items-center sm:justify-between">
          <TextCounter
            words={words}
            characters={characters}
            maxChars={MAX_INPUT_CHARS}
          />
          <ActionToolbar />
        </div>
      </div>
    </section>
  );
}
