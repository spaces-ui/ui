import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { fakeTimersForScope } from '../../testing/utils';
import { useStateWithDelay } from './useStateWithDelay';

describe(useStateWithDelay, () => {
  fakeTimersForScope();

  it('updates state after delay', async () => {
    const handle = renderHook(() => useStateWithDelay(5));

    expect(handle.result.current[0]).toBe(5);

    act(() => handle.result.current[1](10));

    handle.rerender();
    expect(handle.result.current[0]).toBe(10);

    // setState with a 500ms delay
    act(() => handle.result.current[1](20, 500));

    handle.rerender();
    // the time has not passed yet, the state has not updated
    expect(handle.result.current[0]).not.toBe(20);

    await act(vi.runAllTimers);

    handle.rerender();
    // the state updated after the timer
    expect(handle.result.current[0]).toBe(20);
  });

  it('calls callback on state update', async () => {
    const onStateChangeStub = vi.fn();
    const handle = renderHook(() => useStateWithDelay<number>(5, 0, onStateChangeStub));

    expect(handle.result.current[0]).toBe(5);
    expect(onStateChangeStub).not.toHaveBeenCalled();

    act(() => handle.result.current[1](10));

    handle.rerender();
    expect(handle.result.current[0]).toBe(10);
    expect(onStateChangeStub).toHaveBeenCalledExactlyOnceWith(10);

    onStateChangeStub.mockClear();
    // setState with a 500ms delay
    act(() => handle.result.current[1](20, 500));

    handle.rerender();
    // the time has not passed yet, the state has not updated
    expect(handle.result.current[0]).not.toBe(20);
    expect(onStateChangeStub).not.toHaveBeenCalled();

    await act(vi.runAllTimers);

    handle.rerender();
    // the state updated after the timer
    expect(handle.result.current[0]).toBe(20);
    expect(onStateChangeStub).toHaveBeenCalledExactlyOnceWith(20);

    onStateChangeStub.mockClear();

    // setState with a function argument and a 500ms delay
    act(() => handle.result.current[1]((prevValue) => prevValue + 30, 500));

    await act(vi.runAllTimers);
    handle.rerender();

    // the state updated after the timer
    expect(handle.result.current[0]).toBe(50);
    // the callback was called with the correct value
    expect(onStateChangeStub).toHaveBeenCalledExactlyOnceWith(50);
  });
});
