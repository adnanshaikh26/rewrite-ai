import { MODES } from '../../constants/modes.js';
import { TONE_LIST } from '../../constants/tones.js';
import { useApp } from '../../hooks/useApp.js';
import Select from '../ui/Select.jsx';

export default function ToneSelector() {
  const { mode, tone, setTone, isLoading, resetError } = useApp();

  if (mode !== MODES.TONE) return null;

  return (
    <Select
      label="Tone"
      value={tone}
      disabled={isLoading}
      onChange={(e) => {
        setTone(e.target.value);
        resetError();
      }}
      options={TONE_LIST}
      className="max-w-xs animate-fade-in"
    />
  );
}
