import { act } from 'react';
import { fireEvent, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { fakeTimersForScope } from '../testing/utils.tsx';
import { useTodayDate } from './useTodayDate';

describe(useTodayDate, () => {
  fakeTimersForScope(false);

  it('returns same date if day is not changed', () => {
    const currentDate = new Date(2024, 2, 3);
    currentDate.setHours(10);
    vi.setSystemTime(currentDate);

    const listenDayChangesForUpdate = true;
    const hookResult = renderHook(() => useTodayDate(listenDayChangesForUpdate));

    expect(hookResult.result.current).toStrictEqual(currentDate);

    // change the time slightly, but the day stays the same
    let now = new Date(currentDate);
    now.setHours(now.getHours() + 2);
    vi.setSystemTime(now);

    hookResult.rerender();

    // the same day is returned
    expect(hookResult.result.current.getDate()).toStrictEqual(currentDate.getDate());

    hookResult.unmount();
  });

  it('returns same date if time is changed but there is no timeout or visibilitychange event', () => {
    const currentDate = new Date(2024, 2, 3);
    currentDate.setHours(10);
    vi.setSystemTime(currentDate);

    const listenDayChangesForUpdate = true;
    const hookResult = renderHook(() => useTodayDate(listenDayChangesForUpdate));

    expect(hookResult.result.current).toStrictEqual(currentDate);

    // change the current date to the next day
    let now = new Date(currentDate);
    now.setDate(now.getDate() + 1);
    vi.setSystemTime(now);

    hookResult.rerender();

    // the same day is returned
    expect(hookResult.result.current.getDate()).toStrictEqual(currentDate.getDate());

    hookResult.unmount();
  });

  it('returns next day if timer is fired', async () => {
    const currentDate = new Date(2024, 2, 3);
    currentDate.setHours(10);
    vi.setSystemTime(currentDate);
    const setTimeoutStub = vi.spyOn(window, 'setTimeout');

    const listenDayChangesForUpdate = true;
    const hookResult = renderHook(() => useTodayDate(listenDayChangesForUpdate));

    expect(hookResult.result.current).toStrictEqual(currentDate);

    // change the current date to the next day
    await act(vi.runAllTimers);

    hookResult.rerender();

    // the next day is returned
    expect(hookResult.result.current.getDate()).toStrictEqual(4);
    // check that there were no extra re-renders
    // if the timer had not updated the day,
    // there would be a third setTimeout call, because the code
    // checking whether the day changed would run in the timeout and the state would update again.
    expect(setTimeoutStub).toHaveBeenCalledTimes(2);
  });

  it('returns same day if visibilitychange event fired but day is not changed', () => {
    const currentDate = new Date(2024, 2, 3);
    currentDate.setHours(10);
    vi.setSystemTime(currentDate);

    const listenDayChangesForUpdate = true;
    const hookResult = renderHook(() => useTodayDate(listenDayChangesForUpdate));

    expect(hookResult.result.current).toStrictEqual(currentDate);

    vi.spyOn(document, 'visibilityState', 'get').mockImplementation(() => 'visible');
    fireEvent(document, new Event('visibilitychange'));

    hookResult.rerender();

    // the same day is returned
    expect(hookResult.result.current.getDate()).toStrictEqual(3);
  });

  it('returns same day if visibilitychange event fired with hidden state even if day is changed', () => {
    const currentDate = new Date(2024, 2, 3);
    currentDate.setHours(10);
    vi.setSystemTime(currentDate);

    const listenDayChangesForUpdate = true;
    const hookResult = renderHook(() => useTodayDate(listenDayChangesForUpdate));

    expect(hookResult.result.current).toStrictEqual(currentDate);

    // change the current date to the next day
    let now = new Date(currentDate);
    now.setDate(now.getDate() + 1);
    vi.setSystemTime(now);

    // visibilityState = hidden
    vi.spyOn(document, 'visibilityState', 'get').mockImplementation(() => 'hidden');
    fireEvent(document, new Event('visibilitychange'));

    hookResult.rerender();

    // the same day is returned
    expect(hookResult.result.current.getDate()).toStrictEqual(3);
  });

  it('returns next day when visibilitychange event fired and day is changed', () => {
    const currentDate = new Date(2024, 2, 3);
    currentDate.setHours(10);
    vi.setSystemTime(currentDate);

    const listenDayChangesForUpdate = true;
    const hookResult = renderHook(() => useTodayDate(listenDayChangesForUpdate));

    expect(hookResult.result.current).toStrictEqual(currentDate);

    // change the current date to the next day
    let now = new Date(currentDate);
    now.setDate(now.getDate() + 1);
    vi.setSystemTime(now);

    // visibilityState = hidden
    vi.spyOn(document, 'visibilityState', 'get').mockImplementation(() => 'visible');
    fireEvent(document, new Event('visibilitychange'));

    hookResult.rerender();

    // the next day is returned
    expect(hookResult.result.current.getDate()).toStrictEqual(4);
  });
});
