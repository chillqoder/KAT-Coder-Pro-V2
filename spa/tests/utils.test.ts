import { describe, it, expect } from 'vitest';
import { findAllStrings, isLikelyImageUrl, extractImageUrls } from '../lib/utils';

describe('findAllStrings', () => {
  it('extracts strings from flat objects', () => {
    const obj = { name: 'test', url: 'https://example.com/image.jpg' };
    const result = findAllStrings(obj);
    expect(result).toEqual([
      { value: 'test', path: 'name' },
      { value: 'https://example.com/image.jpg', path: 'url' },
    ]);
  });

  it('extracts strings from nested objects', () => {
    const obj = { a: { b: { c: 'deep' } }, d: 'top' };
    const result = findAllStrings(obj);
    expect(result).toEqual([
      { value: 'deep', path: 'a.b.c' },
      { value: 'top', path: 'd' },
    ]);
  });

  it('extracts strings from arrays', () => {
    const obj = { items: ['one', 'two'] };
    const result = findAllStrings(obj);
    expect(result).toEqual([
      { value: 'one', path: 'items[0]' },
      { value: 'two', path: 'items[1]' },
    ]);
  });

  it('handles empty objects and arrays', () => {
    expect(findAllStrings({})).toEqual([]);
    expect(findAllStrings([])).toEqual([]);
    expect(findAllStrings(null)).toEqual([]);
    expect(findAllStrings(undefined)).toEqual([]);
    expect(findAllStrings(42)).toEqual([]);
  });
});

describe('isLikelyImageUrl', () => {
  it('detects URLs with image extensions', () => {
    expect(isLikelyImageUrl('https://example.com/image.jpg')).toBe(true);
    expect(isLikelyImageUrl('https://example.com/image.jpeg')).toBe(true);
    expect(isLikelyImageUrl('https://example.com/image.png')).toBe(true);
    expect(isLikelyImageUrl('https://example.com/image.gif')).toBe(true);
    expect(isLikelyImageUrl('https://example.com/image.webp')).toBe(true);
    expect(isLikelyImageUrl('https://example.com/image.avif')).toBe(true);
    expect(isLikelyImageUrl('https://example.com/image.bmp')).toBe(true);
  });

  it('detects URLs with query strings', () => {
    expect(isLikelyImageUrl('https://example.com/image.jpg?w=100')).toBe(true);
  });

  it('accepts HTTP URLs without extension under length limit', () => {
    expect(isLikelyImageUrl('https://example.com/images/12345')).toBe(true);
  });

  it('rejects non-HTTP URLs', () => {
    expect(isLikelyImageUrl('ftp://example.com/image.jpg')).toBe(false);
    expect(isLikelyImageUrl('data:image/png;base64,abc')).toBe(false);
    expect(isLikelyImageUrl('not-a-url')).toBe(false);
  });

  it('accepts HTTP URLs without image extension if under length limit', () => {
    expect(isLikelyImageUrl('https://example.com/document.pdf')).toBe(true);
    expect(isLikelyImageUrl('https://example.com/page.html')).toBe(true);
  });

  it('rejects non-HTTP URLs', () => {
    expect(isLikelyImageUrl('ftp://example.com/image.jpg')).toBe(false);
    expect(isLikelyImageUrl('data:image/png;base64,abc')).toBe(false);
    expect(isLikelyImageUrl('not-a-url')).toBe(false);
  });

  it('rejects very long URLs without extension', () => {
    const longUrl = 'https://example.com/' + 'a'.repeat(200);
    expect(isLikelyImageUrl(longUrl)).toBe(false);
  });
});

describe('extractImageUrls', () => {
  it('extracts image URLs from nested structures', () => {
    const obj = {
      poster: 'https://example.com/poster.jpg',
      backdrop: 'https://example.com/backdrop.png',
      name: 'not an image',
      nested: { deep: 'https://example.com/deep.gif' },
    };
    const result = extractImageUrls(obj);
    expect(result).toContain('https://example.com/poster.jpg');
    expect(result).toContain('https://example.com/backdrop.png');
    expect(result).toContain('https://example.com/deep.gif');
    expect(result).not.toContain('not an image');
  });

  it('returns empty array for objects without images', () => {
    expect(extractImageUrls({ name: 'test', count: 42 })).toEqual([]);
  });
});
