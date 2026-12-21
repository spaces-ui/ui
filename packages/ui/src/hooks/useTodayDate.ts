import * as React from 'react';
import { isSameDate } from '@spaces-ui/utils';
import { startOfTomorrow } from '../lib/date';
import { useDOM } from '../lib/dom';

/**
 * Optionally updated today's date
 *
 * The date is today (according to the system time)
 *
 * Hours, minutes, seconds, milliseconds are arbitrary
 *
 * @param listenDayChangesForUpdate - whether to subscribe to calendar day changes
 */
export function useTodayDate(listenDayChangesForUpdate = false): Date {
  const { document, window } = useDOM();
  const [todayDate, setTodayDate] = React.useState(() => new Date());

  React.useEffect(
    function setupTodaysDateRecalculationListener() {
      if (!listenDayChangesForUpdate || !document || !window) {
        return;
      }

      let timeout: number | undefined = undefined;

      const recalcTimeout = () => {
        if (document.visibilityState === 'visible') {
          const now = new Date();

          const timeToDayChange = Number(startOfTomorrow()) - Number(now);

          // Remove the old timeout
          window.clearTimeout(timeout);

          // Create a new timeout
          timeout = window.setTimeout(() => {
            setTodayDate(new Date());
          }, timeToDayChange);

          // If todayDate was not updated in the timeout, update it when the tab is visited
          if (!isSameDate(todayDate, now)) {
            setTodayDate(now);
          }
        }
      };

      recalcTimeout();

      // Create a visibilitychange listener so a state update is not missed after the tab is frozen
      // If the user left it untouched for a long time, closed the laptop lid, etc.
      // https://developer.chrome.com/blog/page-lifecycle-api/
      document.addEventListener('visibilitychange', recalcTimeout);

      return () => {
        window.clearTimeout(timeout);
        document.removeEventListener('visibilitychange', recalcTimeout);
      };
    },
    [document, listenDayChangesForUpdate, todayDate, window],
  );

  return todayDate;
}
