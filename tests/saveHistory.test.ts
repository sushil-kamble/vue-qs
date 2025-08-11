import { describe, it, expect, vi, beforeEach } from 'vitest';
import { saveHistory } from '@/index';

describe('saveHistory', () => {
  beforeEach(() => {
    // reset URL between tests
    const url = new URL(window.location.href);
    url.search = '';
    window.history.replaceState({}, '', url);
  });

  it('updates URL and uses replaceState by default', () => {
    const replaceSpy = vi.spyOn(window.history, 'replaceState');
    const pushSpy = vi.spyOn(window.history, 'pushState');

    saveHistory({ a: '1' });

    const url = new URL(window.location.href);
    expect(url.searchParams.get('a')).toBe('1');
    expect(replaceSpy).toHaveBeenCalled();
    expect(pushSpy).not.toHaveBeenCalled();
  });

  it('uses pushState when history="push"', () => {
    const pushSpy = vi.spyOn(window.history, 'pushState');

    saveHistory({ b: '2' }, { history: 'push' });

    const url = new URL(window.location.href);
    expect(url.searchParams.get('b')).toBe('2');
    expect(pushSpy).toHaveBeenCalled();
  });

  it('merges and removes keys (undefined deletes)', () => {
    saveHistory({ x: '1', y: '2' });
    let url = new URL(window.location.href);
    expect(url.searchParams.get('x')).toBe('1');
    expect(url.searchParams.get('y')).toBe('2');

    saveHistory({ x: undefined, y: '3' });
    url = new URL(window.location.href);
    expect(url.searchParams.get('x')).toBe(null);
    expect(url.searchParams.get('y')).toBe('3');
  });
});