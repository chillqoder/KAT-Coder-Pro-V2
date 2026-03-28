export function findAllStrings(obj: unknown, path = ''): Array<{ value: string; path: string }> {
  const results: Array<{ value: string; path: string }> = [];

  if (obj === null || obj === undefined) return results;

  if (typeof obj === 'string') {
    if (obj.length > 0) {
      results.push({ value: obj, path: path || 'value' });
    }
    return results;
  }

  if (Array.isArray(obj)) {
    obj.forEach((item, index) => {
      const newPath = path ? `${path}[${index}]` : `[${index}]`;
      results.push(...findAllStrings(item, newPath));
    });
    return results;
  }

  if (typeof obj === 'object') {
    for (const [key, value] of Object.entries(obj)) {
      const newPath = path ? `${path}.${key}` : key;
      results.push(...findAllStrings(value, newPath));
    }
    return results;
  }

  return results;
}

export function isLikelyImageUrl(url: string): boolean {
  const hasHttp = /^https?:\/\//i.test(url);
  if (!hasHttp) return false;
  const hasImageExt = /\.(jpe?g|png|gif|webp|avif|bmp)(\?.*)?$/i.test(url);
  return hasImageExt || url.length < 200;
}

export async function validateImage(url: string, timeoutMs = 8000): Promise<'valid' | 'broken'> {
  return new Promise((resolve) => {
    const img = new Image();
    let done = false;

    const timer = setTimeout(() => {
      if (!done) {
        done = true;
        resolve('broken');
      }
    }, timeoutMs);

    img.onload = () => {
      if (!done) {
        done = true;
        clearTimeout(timer);
        resolve('valid');
      }
    };

    img.onerror = () => {
      if (!done) {
        done = true;
        clearTimeout(timer);
        resolve('broken');
      }
    };

    img.src = url;
  });
}

export function extractImageUrls(obj: unknown): string[] {
  const allStrings = findAllStrings(obj);
  return allStrings
    .map(s => s.value)
    .filter(isLikelyImageUrl);
}

export function getCardTitle(obj: Record<string, unknown>, index: number): string {
  if (typeof obj.title === 'string' && obj.title) return obj.title;
  if (typeof obj.name === 'string' && obj.name) return obj.name;
  if (typeof obj.id === 'string' && obj.id) return obj.id;
  if (typeof obj.id === 'number') return String(obj.id);
  return `#${index}`;
}
