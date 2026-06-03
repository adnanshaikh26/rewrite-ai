import { MODE_LIST } from '../../constants/modes.js';
import { useRewriteShortcut } from '../../hooks/useRewriteShortcut.js';
import Footer from './Footer.jsx';
import Header from './Header.jsx';
import InputPanel from '../panels/InputPanel.jsx';
import OutputPanel from '../panels/OutputPanel.jsx';

export default function AppLayout() {
  useRewriteShortcut();

  return (
    <div className="flex min-h-screen flex-col bg-mesh">
      <Header />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 lg:px-8">
        <section className="mb-8 text-center sm:text-left">
          <p className="mb-2 inline-flex items-center rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
            Powered by Google Gemini
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-primary sm:text-3xl lg:text-4xl">
            Transform your writing with AI
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-secondary sm:mx-0 sm:text-base">
            {MODE_LIST.map((m) => m.label.toLowerCase()).join(', ')} — and
            more. Paste your text and rewrite in one click.
          </p>
        </section>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:gap-8">
          <InputPanel />
          <OutputPanel />
        </div>
      </main>
      <Footer />
    </div>
  );
}
