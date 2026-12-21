import { act } from 'react';
import { fireEvent, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { fakeTimersForScope } from '../../testing/utils.tsx';
import { useAutoPlay } from './hooks';

describe(useAutoPlay, () => {
  fakeTimersForScope(false);
  it('should call callback when fire event visibilitychange', () => {
    const callback = vi.fn();

    let visibilityState: Document['visibilityState'] = 'visible';

    vi.spyOn(document, 'visibilityState', 'get').mockImplementation(() => visibilityState);

    renderHook(() => useAutoPlay({ timeout: 100, slideIndex: 0, onNext: callback }));
    vi.runAllTimers();
    expect(callback).toHaveBeenCalledTimes(1);

    fireEvent(document, new Event('visibilitychange'));
    vi.runAllTimers();
    expect(callback).toHaveBeenCalledTimes(2);

    visibilityState = 'hidden';

    fireEvent(document, new Event('visibilitychange'));
    vi.runAllTimers();
    expect(callback).toHaveBeenCalledTimes(2);
  });

  it('should not call callback when timeout = 0', () => {
    const callback = vi.fn();

    renderHook(() => useAutoPlay({ timeout: 0, slideIndex: 0, onNext: callback }));
    vi.runAllTimers();
    expect(callback).toHaveBeenCalledTimes(0);
  });

  it('check controls working', async () => {
    const callback = vi.fn();

    let visibilityState: Document['visibilityState'] = 'visible';

    vi.spyOn(document, 'visibilityState', 'get').mockImplementation(() => visibilityState);

    const res = renderHook(() => useAutoPlay({ timeout: 100, slideIndex: 0, onNext: callback }));
    await act(vi.runAllTimers);
    expect(callback).toHaveBeenCalledTimes(1);

    // Stop the hook
    act(() => {
      res.result.current[0]();
    });
    res.rerender();
    // The visibilityChange event fires
    fireEvent(document, new Event('visibilitychange'));
    await act(vi.runAllTimers);
    // But the callback does not fire when the timers expire
    expect(callback).toHaveBeenCalledTimes(1);

    // Resume the hook
    act(() => {
      res.result.current[1]();
    });
    res.rerender();
    // The visibilityChange event fires
    fireEvent(document, new Event('visibilitychange'));
    await act(vi.runAllTimers);
    // the callback fires when the timers expire
    expect(callback).toHaveBeenCalledTimes(2);
  });
});
