'use client';

import { useMemo } from 'react';
import { useStore } from '@/lib/store';

export default function MetricsPanel() {
  const items = useStore((s) => s.items);
  const selectedIndices = useStore((s) => s.selectedIndices);
  const setActiveTab = useStore((s) => s.setActiveTab);
  const validationProgress = useStore((s) => s.validationProgress);

  const metrics = useMemo(() => {
    let noImages = 0;
    let allValid = 0;
    let anyValid = 0;
    let someBroken = 0;
    let allBroken = 0;

    items.forEach((item) => {
      switch (item.status) {
        case 'no_images': noImages++; break;
        case 'all_valid': allValid++; break;
        case 'any_valid': anyValid++; break;
        case 'some_broken': someBroken++; break;
        case 'all_broken': allBroken++; break;
      }
    });

    return {
      total: items.length,
      noImages,
      allValid,
      anyValid: anyValid + allValid,
      someBroken,
      allBroken,
      selected: selectedIndices.size,
    };
  }, [items, selectedIndices]);

  const isProgressing = validationProgress.total > 0 && validationProgress.validated < validationProgress.total;

  return (
    <div className="w-full max-w-6xl mx-auto px-4 mb-4">
      <div className="flex flex-wrap gap-3 items-center">
        <MetricBadge
          label="Total"
          value={metrics.total}
          onClick={() => setActiveTab('all')}
        />
        <MetricBadge
          label="No images"
          value={metrics.noImages}
          color="gray"
          onClick={() => setActiveTab('no_images')}
        />
        <MetricBadge
          label="All valid"
          value={metrics.allValid}
          color="green"
          onClick={() => setActiveTab('all_valid')}
        />
        <MetricBadge
          label="Any valid"
          value={metrics.anyValid}
          color="teal"
          onClick={() => setActiveTab('any_valid')}
        />
        <MetricBadge
          label="Some broken"
          value={metrics.someBroken}
          color="orange"
          onClick={() => setActiveTab('some_broken')}
        />
        <MetricBadge
          label="All broken"
          value={metrics.allBroken}
          color="red"
          onClick={() => setActiveTab('all_broken')}
        />
        <MetricBadge
          label="Selected"
          value={metrics.selected}
          color="blue"
          onClick={() => setActiveTab('selected')}
        />
        {isProgressing && (
          <div className="text-sm text-zinc-500">
            {validationProgress.validated} / {validationProgress.total} validated
          </div>
        )}
      </div>
    </div>
  );
}

function MetricBadge({ label, value, color = 'zinc', onClick }: { label: string; value: number; color?: string; onClick: () => void }) {
  const colorClasses: Record<string, string> = {
    zinc: 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200',
    green: 'bg-green-100 text-green-700 hover:bg-green-200',
    teal: 'bg-teal-100 text-teal-700 hover:bg-teal-200',
    orange: 'bg-orange-100 text-orange-700 hover:bg-orange-200',
    red: 'bg-red-100 text-red-700 hover:bg-red-200',
    blue: 'bg-blue-100 text-blue-700 hover:bg-blue-200',
  };

  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${colorClasses[color]}`}
    >
      {label}: <span className="font-semibold">{value}</span>
    </button>
  );
}
