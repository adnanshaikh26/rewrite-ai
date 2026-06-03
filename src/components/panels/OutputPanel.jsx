import { Copy } from 'lucide-react';
import { MODE_LIST } from '../../constants/modes.js';
import { useApp } from '../../hooks/useApp.js';
import ErrorAlert from '../feedback/ErrorAlert.jsx';
import EmptyState from '../feedback/EmptyState.jsx';
import LoadingOverlay from '../feedback/LoadingOverlay.jsx';
import IconButton from '../ui/IconButton.jsx';
import PanelHeader from './PanelHeader.jsx';

function getModeLabel(modeId) {
  return MODE_LIST.find((m) => m.id === modeId)?.label ?? modeId;
}

export default function OutputPanel() {
  const { outputText, mode, isLoading } = useApp();
  const hasOutput = Boolean(outputText?.trim());

  const handleCopy = async () => {
    if (!outputText) return;
    try {
      await navigator.clipboard.writeText(outputText);
    } catch {
      // Clipboard API may fail on insecure contexts
    }
  };

  return (
    <section className="panel-card relative flex min-h-[360px] flex-col md:min-h-[520px]">
      <PanelHeader title="Rewritten text" badge="AI Output">
        {hasOutput && !isLoading && (
          <IconButton label="Copy to clipboard" onClick={handleCopy}>
            <Copy className="h-4 w-4" />
          </IconButton>
        )}
      </PanelHeader>
      <ErrorAlert />
      <div className="relative flex flex-1 flex-col">
        <LoadingOverlay />
        {hasOutput ? (
          <div className="animate-fade-in flex-1 overflow-y-auto p-4 sm:p-5">
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-primary">
              {outputText}
            </p>
          </div>
        ) : (
          <EmptyState
            description={`Select a mode (${getModeLabel(mode)}), enter text, and click Rewrite.`}
          />
        )}
      </div>
    </section>
  );
}
