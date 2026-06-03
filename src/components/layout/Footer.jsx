export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-default)] py-6">
      <div className="mx-auto max-w-7xl px-4 text-center text-sm text-secondary sm:px-6 lg:px-8">
        <p>
          Powered by{' '}
          <span className="font-medium text-primary">Google Gemini</span>
          {' · '}
          RewriteAI v0.1.0
        </p>
        <p className="mt-1 text-xs text-muted">
          For development use only. Do not expose API keys in production.
        </p>
      </div>
    </footer>
  );
}
