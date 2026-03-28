'use client';

import { useCallback, useState } from 'react';
import { useStore, type CardData } from '@/lib/store';
import { extractImageUrls } from '@/lib/utils';

function findArrayPaths(obj: unknown, currentPath = ''): string[] {
  const paths: string[] = [];
  if (Array.isArray(obj)) {
    paths.push(currentPath || '');
    return paths;
  }
  if (obj !== null && typeof obj === 'object') {
    for (const [key, value] of Object.entries(obj)) {
      const newPath = currentPath ? `${currentPath}.${key}` : key;
      paths.push(...findArrayPaths(value, newPath));
    }
  }
  return paths;
}

function getArrayAtPath(obj: unknown, path: string): unknown[] | null {
  if (!path) {
    return Array.isArray(obj) ? obj : null;
  }
  const parts = path.split('.');
  let current: unknown = obj;
  for (const part of parts) {
    if (current === null || current === undefined || typeof current !== 'object') return null;
    current = (current as Record<string, unknown>)[part];
  }
  return Array.isArray(current) ? current : null;
}

export default function UploadPanel() {
  const setItems = useStore((s) => s.setItems);
  const [error, setError] = useState<string | null>(null);
  const [arrayPath, setArrayPath] = useState<string>('');
  const [detectedPaths, setDetectedPaths] = useState<string[]>([]);
  const [needsPathSelection, setNeedsPathSelection] = useState(false);
  const [rawData, setRawData] = useState<unknown>(null);

  const processData = useCallback((data: unknown, path = '') => {
    const arr = getArrayAtPath(data, path);
    if (!arr) {
      setError('No array found at the specified path.');
      return;
    }

    const cards: CardData[] = arr.map((item, index) => {
      if (typeof item !== 'object' || item === null) {
        return {
          index,
          original: { value: item },
          imageCandidates: [],
          imageResults: new Map(),
          status: 'no_images',
          totalImages: 0,
          validCount: 0,
          brokenCount: 0,
        };
      }
      const record = item as Record<string, unknown>;
      const imageCandidates = extractImageUrls(record);
      return {
        index,
        original: record,
        imageCandidates,
        imageResults: new Map(),
        status: imageCandidates.length > 0 ? 'all_valid' : 'no_images',
        totalImages: 0,
        validCount: 0,
        brokenCount: 0,
      };
    });

    setItems(cards);
    setError(null);
    setNeedsPathSelection(false);
    setDetectedPaths([]);
    setArrayPath('');
    setRawData(null);
  }, [setItems]);

  const handleFile = useCallback((file: File) => {
    if (!file.name.endsWith('.json')) {
      setError('Please upload a .json file.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        const paths = findArrayPaths(data);

        if (paths.length === 0) {
          setError('No arrays found in this JSON file.');
          return;
        }

        if (paths.length === 1) {
          processData(data, paths[0]);
        } else {
          setRawData(data);
          setDetectedPaths(paths);
          setArrayPath(paths[0]);
          setNeedsPathSelection(true);
          setError(null);
        }
      } catch {
        setError('Invalid JSON file.');
      }
    };
    reader.onerror = () => setError('Failed to read file.');
    reader.readAsText(file);
  }, [processData]);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-6">
      <div
        onDrop={onDrop}
        onDragOver={onDragOver}
        className="border-2 border-dashed border-teal-300 rounded-lg p-8 text-center bg-teal-50 hover:bg-teal-100 transition-colors cursor-pointer"
        onClick={() => document.getElementById('file-input')?.click()}
      >
        <div className="text-teal-700 font-medium text-lg mb-2">
          Drop your JSON file here
        </div>
        <div className="text-teal-600 text-sm mb-4">or click to browse</div>
        <input
          id="file-input"
          type="file"
          accept=".json"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) handleFile(file);
          }}
        />
        <button
          type="button"
          className="px-4 py-2 bg-teal-600 text-white rounded-lg text-sm font-medium hover:bg-teal-700 transition-colors"
          onClick={(e) => {
            e.stopPropagation();
            document.getElementById('file-input')?.click();
          }}
        >
          Select File
        </button>
      </div>

      {needsPathSelection && (
        <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <div className="text-amber-800 font-medium mb-2">
            Multiple arrays detected. Select one:
          </div>
          <div className="flex gap-2 items-center">
            <input
              type="text"
              value={arrayPath}
              onChange={(e) => setArrayPath(e.target.value)}
              className="flex-1 px-3 py-2 border border-amber-300 rounded-lg text-sm"
              placeholder="e.g. data.items"
            />
            <button
              type="button"
              onClick={() => rawData && processData(rawData, arrayPath)}
              className="px-4 py-2 bg-amber-600 text-white rounded-lg text-sm font-medium hover:bg-amber-700"
            >
              Load
            </button>
          </div>
          <div className="mt-2 text-amber-700 text-xs">
            Detected: {detectedPaths.map(p => p || '(root)').join(', ')}
          </div>
        </div>
      )}

      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
          {error}
        </div>
      )}
    </div>
  );
}
