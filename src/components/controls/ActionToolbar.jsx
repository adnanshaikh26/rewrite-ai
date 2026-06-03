import { useApp } from '../../hooks/useApp.js';
import Button from '../ui/Button.jsx';
import PrimaryButton from './PrimaryButton.jsx';

export default function ActionToolbar() {
  const { clearAll, runRewrite, isLoading, canRewrite, inputText } = useApp();

  const hasInput = Boolean(inputText);

  return (
    <div className="flex flex-wrap gap-2 sm:justify-end">
      <Button
        variant="ghost"
        size="sm"
        onClick={clearAll}
        disabled={!hasInput || isLoading}
      >
        Clear
      </Button>
      <PrimaryButton
        loading={isLoading}
        disabled={!canRewrite}
        onClick={runRewrite}
      >
        {isLoading ? 'Rewriting…' : 'Rewrite'}
      </PrimaryButton>
    </div>
  );
}
