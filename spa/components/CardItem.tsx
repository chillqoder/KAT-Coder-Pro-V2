'use client';

import { useState, useMemo } from 'react';
import { useStore, type CardData } from '@/lib/store';
import { getCardTitle } from '@/lib/utils';

export default function CardItem({ item }: { item: CardData }) {
  const toggleSelection = useStore((s) => s.toggleSelection);
  const openModal = useStore((s) => s.openModal);
  const isSelected = useStore((s) => s.selectedIndices.has(item.index));
  const [showJson, setShowJson] = useState(false);

  const title = useMemo(() => getCardTitle(item.original, item.index), [item.original, item.index]);

  const previewImages = item.imageCandidates.slice(0, 4);
  const extraCount = item.imageCandidates.length - 4;

  const statusColors: Record<string, string> = {
    all_valid: 'bg-green-100 text-green-700 border-green-200',
    any_valid: 'bg-teal-100 text-teal-700 border-teal-200',
    some_broken: 'bg-orange-100 text-orange-700 border-orange-200',
    all_broken: 'bg-red-100 text-red-700 border-red-200',
    no_images: 'bg-zinc-100 text-zinc-600 border-zinc-200',
  };

  const statusLabels: Record<string, string> = {
    all_valid: 'All valid',
    any_valid: 'Any valid',
    some_broken: 'Some broken',
    all_broken: 'All broken',
    no_images: 'No images',
  };

  const jsonStr = JSON.stringify(item.original, null, 2);
  const truncatedJson = showJson ? jsonStr : jsonStr.slice(0, 200);

  return (
    <div className={`bg-white rounded-lg border shadow-sm overflow-hidden flex flex-col ${isSelected ? 'border-teal-400 ring-2 ring-teal-100' : 'border-zinc-200'}`}>
      <div className="flex items-center justify-between p-3 border-b border-zinc-100">
        <div className="flex items-center gap-2 min-w-0">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={() => toggleSelection(item.index)}
            className="w-4 h-4 text-teal-600 rounded border-zinc-300 focus:ring-teal-500"
          />
          <span className="font-medium text-sm truncate">{title}</span>
        </div>
        <span className={`text-xs px-2 py-0.5 rounded-full border whitespace-nowrap ${statusColors[item.status]}`}>
          {statusLabels[item.status]}
        </span>
      </div>

      {previewImages.length > 0 && (
        <div className="p-3">
          <div className="flex gap-2">
            {previewImages.map((url, i) => (
              <ImageThumbnail key={i} url={url} status={item.imageResults.get(url)} />
            ))}
            {extraCount > 0 && (
              <div className="w-16 h-16 rounded bg-zinc-100 flex items-center justify-center text-xs text-zinc-500 font-medium">
                +{extraCount}
              </div>
            )}
          </div>
        </div>
      )}

      <div className="flex-1 p-3 border-t border-zinc-100 overflow-hidden flex flex-col">
        <div className="text-xs text-zinc-500 mb-1">JSON Preview:</div>
        <pre className="text-xs text-zinc-600 bg-zinc-50 rounded p-2 overflow-auto flex-1 max-h-24 font-mono">
          {truncatedJson}
          {!showJson && jsonStr.length > 200 && '...'}
        </pre>
        {jsonStr.length > 200 && (
          <button
            onClick={() => setShowJson(!showJson)}
            className="text-xs text-teal-600 mt-1 hover:underline text-left"
          >
            {showJson ? 'Show less' : 'Show more'}
          </button>
        )}
        <button
          onClick={() => openModal(item)}
          className="text-xs text-teal-600 mt-1 hover:underline text-left"
        >
          View Full JSON
        </button>
      </div>
    </div>
  );
}

function ImageThumbnail({ url, status }: { url: string; status?: 'loading' | 'valid' | 'broken' }) {
  const [imgStatus, setImgStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  const statusIcon = status || imgStatus;

  return (
    <div className="relative w-16 h-16 rounded overflow-hidden border border-zinc-200 flex-shrink-0">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={url}
        alt=""
        className="w-full h-full object-cover"
        onLoad={() => setImgStatus('loaded')}
        onError={() => setImgStatus('error')}
        loading="lazy"
      />
      <div className={`absolute top-0.5 right-0.5 w-4 h-4 rounded-full flex items-center justify-center text-[10px] ${
        statusIcon === 'valid' || statusIcon === 'loaded' ? 'bg-green-500 text-white' :
        statusIcon === 'broken' || statusIcon === 'error' ? 'bg-red-500 text-white' :
        'bg-zinc-300 text-zinc-600'
      }`}>
        {statusIcon === 'valid' || statusIcon === 'loaded' ? '✓' :
         statusIcon === 'broken' || statusIcon === 'error' ? '✕' : '…'}
      </div>
    </div>
  );
}
