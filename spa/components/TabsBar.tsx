'use client';

import { useMemo } from 'react';
import { useStore, type TabKey } from '@/lib/store';

const tabs: Array<{ key: TabKey; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'all_valid', label: 'All valid' },
  { key: 'any_valid', label: 'Any valid' },
  { key: 'some_broken', label: 'Some broken' },
  { key: 'all_broken', label: 'All broken' },
  { key: 'no_images', label: 'No images' },
  { key: 'selected', label: 'Selected' },
];

export default function TabsBar() {
  const items = useStore((s) => s.items);
  const activeTab = useStore((s) => s.activeTab);
  const setActiveTab = useStore((s) => s.setActiveTab);
  const selectedIndices = useStore((s) => s.selectedIndices);

  const tabCounts = useMemo(() => {
    const counts: Record<TabKey, number> = {
      all: items.length,
      all_valid: 0,
      any_valid: 0,
      some_broken: 0,
      all_broken: 0,
      no_images: 0,
      selected: selectedIndices.size,
    };

    items.forEach((item) => {
      counts[item.status]++;
    });

    return counts;
  }, [items, selectedIndices]);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 mb-4">
      <div className="flex flex-wrap gap-2">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab.key
                ? 'bg-teal-600 text-white'
                : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
            }`}
          >
            {tab.label} ({tabCounts[tab.key]})
          </button>
        ))}
      </div>
    </div>
  );
}
