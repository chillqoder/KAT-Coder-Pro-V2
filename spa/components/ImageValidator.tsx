'use client';

import { useEffect, useRef, useCallback } from 'react';
import { useStore } from '@/lib/store';
import { validateImage } from '@/lib/utils';
import { Semaphore } from '@/lib/concurrency';

const semaphore = new Semaphore(8);

export default function ImageValidator() {
  const items = useStore((s) => s.items);
  const updateImageStatus = useStore((s) => s.updateImageStatus);
  const setValidationProgress = useStore((s) => s.setValidationProgress);
  const urlCache = useStore((s) => s.urlCache);
  const hasData = useStore((s) => s.hasData);
  const processedRef = useRef<Set<string>>(new Set());

  const validateItem = useCallback(async (index: number, url: string) => {
    const cacheKey = url;
    if (urlCache.has(cacheKey)) {
      updateImageStatus(index, url, urlCache.get(cacheKey)!);
      return;
    }

    await semaphore.run(async () => {
      const status = await validateImage(url);
      updateImageStatus(index, url, status);
    });
  }, [updateImageStatus, urlCache]);

  useEffect(() => {
    if (!hasData) {
      processedRef.current = new Set();
      setValidationProgress(0, 0);
      return;
    }

    const allUrls: Array<{ index: number; url: string }> = [];
    items.forEach((item) => {
      item.imageCandidates.forEach((url) => {
        const key = `${item.index}:${url}`;
        if (!processedRef.current.has(key)) {
          allUrls.push({ index: item.index, url });
          processedRef.current.add(key);
        }
      });
    });

    const total = allUrls.length;
    let validated = 0;

    setValidationProgress(0, total);

    allUrls.forEach(({ index, url }) => {
      validateItem(index, url).then(() => {
        validated++;
        setValidationProgress(validated, total);
      });
    });
  }, [items, hasData, validateItem, setValidationProgress]);

  return null;
}
