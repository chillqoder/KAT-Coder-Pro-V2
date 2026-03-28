'use client';

import { useMemo } from 'react';
import { useStore } from '@/lib/store';

export default function ActionBar() {
  const items = useStore((s) => s.items);
  const activeTab = useStore((s) => s.activeTab);
  const selectedIndices = useStore((s) => s.selectedIndices);
  const selectAll = useStore((s) => s.selectAll);
  const deselectAll = useStore((s) => s.deselectAll);
  const invertSelection = useStore((s) => s.invertSelection);

  const filteredIndices = useMemo(() => {
    switch (activeTab) {
      case 'all': return items.map(i => i.index);
      case 'selected': return [...selectedIndices];
      default: return items.filter(i => i.status === activeTab).map(i => i.index);
    }
  }, [items, activeTab, selectedIndices]);

  const handleSelectTab = () => selectAll(filteredIndices);
  const handleSelectAnyValid = () => {
    const indices = items.filter(i => i.status === 'any_valid' || i.status === 'all_valid').map(i => i.index);
    selectAll(indices);
  };
  const handleSelectAllValid = () => {
    const indices = items.filter(i => i.status === 'all_valid').map(i => i.index);
    selectAll(indices);
  };

  const handleDownload = () => {
    const selected = items.filter(i => selectedIndices.has(i.index));
    const data = selected.map(i => i.original);
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const now = new Date();
    const dateStr = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
    a.href = url;
    a.download = `json-image-cleaner-${dateStr}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopy = async () => {
    const selected = items.filter(i => selectedIndices.has(i.index));
    const data = JSON.stringify(selected.map(i => i.original), null, 2);
    await navigator.clipboard.writeText(data);
  };

  const hasData = items.length > 0;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-zinc-200 shadow-lg z-10">
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleSelectTab}
            disabled={!hasData}
            className="px-3 py-1.5 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Select all on current tab
          </button>
          <button
            onClick={handleSelectAnyValid}
            disabled={!hasData}
            className="px-3 py-1.5 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Select all with any valid image
          </button>
          <button
            onClick={handleSelectAllValid}
            disabled={!hasData}
            className="px-3 py-1.5 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Select all with only valid images
          </button>
          <button
            onClick={deselectAll}
            disabled={!hasData}
            className="px-3 py-1.5 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Deselect all
          </button>
          <button
            onClick={invertSelection}
            disabled={!hasData}
            className="px-3 py-1.5 bg-zinc-100 text-zinc-700 rounded-lg text-sm font-medium hover:bg-zinc-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            Invert selection
          </button>

          <div className="ml-auto flex items-center gap-2">
            <span className="text-sm text-zinc-500">
              {selectedIndices.size} selected
            </span>
            <button
              onClick={handleCopy}
              disabled={selectedIndices.size === 0}
              className="px-3 py-1.5 bg-teal-600 text-white rounded-lg text-sm font-medium hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Copy
            </button>
            <button
              onClick={handleDownload}
              disabled={selectedIndices.size === 0}
              className="px-3 py-1.5 bg-teal-600 text-white rounded-lg text-sm font-medium hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Download JSON
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
