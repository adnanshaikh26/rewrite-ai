import { Copy } from 'lucide-react';
import EmptyState from '../feedback/EmptyState.jsx';
import IconButton from '../ui/IconButton.jsx';
import PanelHeader from './PanelHeader.jsx';

export default function OutputPanel({ outputText = '' }) {
  const hasOutput = Boolean(outputText?.trim());

  return (
    <section className="panel-card flex min-h-[360px] flex-col md:min-h-[520px]">
      <PanelHeader title="Rewritten text" badge="AI Output">
        {hasOutput && (
          <IconButton label="Copy to clipboard">
            <Copy className="h-4 w-4" />
          </IconButton>
        )}
      </PanelHeader>
      <div className="flex flex-1 flex-col">
        {hasOutput ? (
          <div className="animate-fade-in flex-1 p-4 sm:p-5">
            <p className="whitespace-pre-wrap text-sm leading-relaxed text-primary">
              {outputText}
            </p>
          </div>
        ) : (
          <EmptyState />
        )}
      </div>
    </section>
  );
}
