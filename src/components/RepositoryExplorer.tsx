import { useState } from 'react';
import { Check, Copy, Download, FileText, FolderOpen } from 'lucide-react';
import { REPOSITORY_NODES } from '../data/repositoryFiles';

export function RepositoryExplorer() {
  const [selectedPath, setSelectedPath] = useState<string>(REPOSITORY_NODES[0].path);
  const [viewMode, setViewMode] = useState<'formatted' | 'raw'>('formatted');
  const [copied, setCopied] = useState(false);

  const activeNode =
    REPOSITORY_NODES.find((node) => node.path === selectedPath) ?? REPOSITORY_NODES[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeNode.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([activeNode.content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = activeNode.label.replace('/', '_');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-[#FAF9F6] p-5 sm:p-8">
      <div className="flex flex-col gap-4 border-b border-[#E4E0D8] pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#7A1C24]">
            Research &amp; Journalist Archive
          </p>
          <h2 className="mt-1.5 font-serif text-2xl font-bold tracking-tight text-[#1A1A1A] sm:text-3xl">
            Biographical Research &amp; Dossier Explorer
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#52525B]">
            Inspect the underlying Markdown dossiers, archived press transcripts, and{' '}
            <span className="font-mono text-xs text-[#1A1A1A]">rules.md</span> repository structure.
          </p>
        </div>

        <div className="inline-flex self-start border border-[#E4E0D8] bg-white p-1">
          <button
            type="button"
            onClick={() => setViewMode('formatted')}
            className={`min-h-[40px] px-4 text-xs font-semibold uppercase tracking-[0.1em] transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'formatted'
                ? 'bg-[#5C1319] text-white'
                : 'text-[#52525B] hover:text-[#1A1A1A]'
            }`}
          >
            Formatted
          </button>
          <button
            type="button"
            onClick={() => setViewMode('raw')}
            className={`min-h-[40px] px-4 text-xs font-semibold uppercase tracking-[0.1em] transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'raw'
                ? 'bg-[#5C1319] text-white'
                : 'text-[#52525B] hover:text-[#1A1A1A]'
            }`}
          >
            Raw Markdown
          </button>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 overflow-hidden border border-[#E4E0D8] bg-white lg:grid-cols-12">
        <aside className="max-h-[300px] overflow-y-auto border-b border-[#E4E0D8] bg-[#F3EFEA] p-4 lg:col-span-4 lg:max-h-[540px] lg:border-r lg:border-b-0">
          <div className="mb-3 flex items-center gap-2 px-2 text-xs font-semibold tracking-wider uppercase text-[#52525B]">
            <FolderOpen className="h-4 w-4 text-[#7A1C24]" aria-hidden="true" />
            <span>Repository Files</span>
          </div>

          <nav aria-label="Repository files" className="space-y-1">
            {REPOSITORY_NODES.map((node) => {
              const isSelected = node.path === activeNode.path;
              return (
                <button
                  key={node.path}
                  type="button"
                  onClick={() => setSelectedPath(node.path)}
                  className={`flex min-h-[48px] w-full items-start gap-2.5 px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5C1319] ${
                    isSelected
                      ? 'border-l-2 border-[#D99B26] bg-white text-[#5C1319] ring-1 ring-[#E4E0D8]'
                      : 'text-[#1A1A1A] hover:bg-white/70'
                  }`}
                >
                  <FileText
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      isSelected ? 'text-[#5C1319]' : 'text-[#52525B]'
                    }`}
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="truncate font-mono text-xs font-medium">{node.path}</p>
                    <p className="mt-0.5 truncate text-[11px] text-[#52525B]">{node.folder}</p>
                  </div>
                </button>
              );
            })}
          </nav>
        </aside>

        <div className="flex flex-col lg:col-span-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E0D8] px-5 py-4 sm:px-6">
            <div className="min-w-0">
              <p className="truncate font-mono text-xs font-semibold text-[#1A1A1A]">
                {activeNode.path}
              </p>
              <p className="mt-0.5 text-xs text-[#52525B]">{activeNode.description}</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[44px] items-center gap-1.5 border border-[#E4E0D8] bg-[#F3EFEA] px-4 text-xs font-semibold uppercase tracking-[0.1em] text-[#1A1A1A] transition-colors hover:border-[#5C1319] hover:text-[#5C1319] whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#5C1319]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy .md</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex min-h-[44px] items-center gap-1.5 bg-[#5C1319] px-4 text-xs font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-[#161618] whitespace-nowrap"
              >
                <Download className="h-3.5 w-3.5 text-[#EAB34B]" aria-hidden="true" />
                <span>Download</span>
              </button>
            </div>
          </div>

          <div className="max-h-[500px] overflow-y-auto p-6">
            {viewMode === 'raw' ? (
              <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-[#1A1A1A] whitespace-pre-wrap">
                {activeNode.content}
              </pre>
            ) : (
              <div className="space-y-3 text-sm leading-relaxed text-[#1A1A1A]">
                {activeNode.content.split('\n').map((line, i) => {
                  if (line.startsWith('# ')) {
                    return (
                      <h3
                        key={i}
                        className="border-b border-[#E4E0D8] pb-2 font-serif text-xl font-bold text-[#1A1A1A]"
                      >
                        {line.slice(2)}
                      </h3>
                    );
                  }
                  if (line.startsWith('## ')) {
                    return (
                      <h4 key={i} className="pt-3 font-serif text-base font-bold text-[#7A1C24]">
                        {line.slice(3)}
                      </h4>
                    );
                  }
                  if (line.startsWith('### ')) {
                    return (
                      <h5 key={i} className="pt-2 font-mono text-xs font-semibold text-[#1A1A1A]">
                        {line.slice(4)}
                      </h5>
                    );
                  }
                  if (line.startsWith('- ')) {
                    return (
                      <p key={i} className="pl-4 text-sm text-[#52525B]">
                        • {line.slice(2)}
                      </p>
                    );
                  }
                  if (line.startsWith('|')) {
                    return (
                      <p key={i} className="font-mono text-xs text-[#52525B]">
                        {line}
                      </p>
                    );
                  }
                  if (line.trim() === '') {
                    return <div key={i} className="h-1" />;
                  }
                  return (
                    <p key={i} className="max-w-prose text-sm text-[#1A1A1A]">
                      {line}
                    </p>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
