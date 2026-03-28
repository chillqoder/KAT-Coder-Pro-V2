'use client';

import { useMemo } from 'react';
import { useStore } from '@/lib/store';
import CardItem from './CardItem';

export default function CardsGrid() {
  const items = useStore((s) => s.items);
  const activeTab = useStore((s) => s.activeTab);
  const selectedIndices = useStore((s) => s.selectedIndices);

  const filteredItems = useMemo(() => {
    switch (activeTab) {
      case 'all': return items;
      case 'selected': return items.filter(item => selectedIndices.has(item.index));
      default: return items.filter(item => item.status === activeTab);
    }
  }, [items, activeTab, selectedIndices]);

  if (filteredItems.length === 0) {
    return (
      <div className="w-full max-w-6xl mx-auto px-4 py-12 text-center text-zinc-500">
        No items to display.
      </div>
    );
  }

  return (
    <div className="w-full max-w-6xl mx-auto px-4 pb-24">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredItems.map((item) => (
          <CardItem key={item.index} item={item} />
        ))}
      </div>
    </div>
  );
}
