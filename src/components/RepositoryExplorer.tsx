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
    <section id="repository" className="bg-[#F2EDE4]/70">
      <div className="mx-auto max-w-[1200px] px-6 py-14">
        <div className="flex flex-col gap-4 border-b border-[#D6CEBE] pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#9A3412]">
              Repository Architecture
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917]">
              Knowledge Base &amp; rules.md Inspector
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#57534E]">
              Browse the structured Markdown knowledge base defined in the repository’s{' '}
              <span className="font-mono text-xs text-[#1C1917]">rules.md</span> blueprint, inspect
              citation formatting, or export individual sector files.
            </p>
          </div>

          <div className="flex items-center gap-1 border border-[#D6CEBE] bg-[#FBF9F5] p-1 self-start">
            <button
              type="button"
              onClick={() => setViewMode('formatted')}
              className={`px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'formatted'
                  ? 'bg-[#1C1917] text-[#FBF9F5]'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Formatted View
            </button>
            <button
              type="button"
              onClick={() => setViewMode('raw')}
              className={`px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'raw'
                  ? 'bg-[#1C1917] text-[#FBF9F5]'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              Raw Markdown
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 border border-[#D6CEBE] bg-[#FBF9F5] lg:grid-cols-12">
          <aside className="border-b border-[#D6CEBE] bg-[#F2EDE4]/50 p-4 lg:col-span-4 lg:border-r lg:border-b-0">
            <div className="mb-3 flex items-center gap-2 px-2 text-xs font-semibold tracking-wider uppercase text-[#57534E]">
              <FolderOpen className="h-4 w-4 text-[#9A3412]" aria-hidden="true" />
              <span>Repository Hierarchy</span>
            </div>

            <nav aria-label="Repository files" className="space-y-1">
              {REPOSITORY_NODES.map((node) => {
                const isSelected = node.path === activeNode.path;
                return (
                  <button
                    key={node.path}
                    type="button"
                    onClick={() => setSelectedPath(node.path)}
                    className={`flex w-full items-start gap-2.5 px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412] ${
                      isSelected
                        ? 'bg-[#FBF9F5] text-[#9A3412] shadow-xs ring-1 ring-[#D6CEBE]'
                        : 'text-[#292524] hover:bg-[#FBF9F5]/70'
                    }`}
                  >
                    <FileText
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        isSelected ? 'text-[#9A3412]' : 'text-[#78716C]'
                      }`}
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-mono text-xs font-medium">{node.path}</p>
                      <p className="mt-0.5 truncate text-[11px] text-[#57534E]">{node.folder}</p>
                    </div>
                  </button>
                );
              })}
            </nav>
          </aside>

          <div className="flex flex-col lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D6CEBE] px-6 py-4">
              <div className="min-w-0">
                <p className="font-mono text-xs font-semibold text-[#1C1917]">
                  {activeNode.path}
                </p>
                <p className="mt-0.5 text-xs text-[#57534E]">{activeNode.description}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 border border-[#D6CEBE] bg-[#F2EDE4] px-3 py-1.5 text-xs font-semibold text-[#1C1917] transition-colors hover:border-[#9A3412] hover:text-[#9A3412] whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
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
                  className="inline-flex items-center gap-1.5 bg-[#1C1917] px-3 py-1.5 text-xs font-semibold text-[#FBF9F5] transition-colors hover:bg-[#9A3412] whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download</span>
                </button>
              </div>
            </div>

            <div className="max-h-[540px] overflow-y-auto p-6">
              {viewMode === 'raw' ? (
                <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-[#292524] whitespace-pre-wrap">
                  {activeNode.content}
                </pre>
              ) : (
                <div className="space-y-3 text-sm leading-relaxed text-[#292524]">
                  {activeNode.content.split('\n').map((line, i) => {
                    if (line.startsWith('# ')) {
                      return (
                        <h3
                          key={i}
                          className="border-b border-[#E7E0D3] pb-2 font-serif text-xl font-semibold text-[#1C1917]"
                        >
                          {line.slice(2)}
                        </h3>
                      );
                    }
                    if (line.startsWith('## ')) {
                      return (
                        <h4
                          key={i}
                          className="pt-3 font-serif text-base font-semibold text-[#9A3412]"
                        >
                          {line.slice(3)}
                        </h4>
                      );
                    }
                    if (line.startsWith('### ')) {
                      return (
                        <h5 key={i} className="pt-2 font-mono text-xs font-semibold text-[#1C1917]">
                          {line.slice(4)}
                        </h5>
                      );
                    }
                    if (line.startsWith('- ')) {
                      return (
                        <p key={i} className="pl-4 text-sm text-[#44403C]">
                          • {line.slice(2)}
                        </p>
                      );
                    }
                    if (line.startsWith('|')) {
                      return (
                        <p key={i} className="font-mono text-xs text-[#44403C]">
                          {line}
                        </p>
                      );
                    }
                    if (line.trim() === '') {
                      return <div key={i} className="h-1" />;
                    }
                    return (
                      <p key={i} className="max-w-prose text-sm text-[#292524]">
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
    </section>
  );
}
