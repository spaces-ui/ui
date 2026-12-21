import * as React from 'react';

type Actions = {
  /**
   * Increments the counter value and triggers a re-render
   *
   * @param delta Amount to increment the counter by. Default: `1`
   */
  increment: (delta?: number) => void;
  /**
   * Decrements the counter value and triggers a re-render
   *
   * @param delta Amount to increment the counter by. Default: `1`
   */
  decrement: (delta?: number) => void;

  /**
   * Function that updates the counter value and triggers a re-render
   */
  setCount: React.Dispatch<React.SetStateAction<number>>;
};

/**
 * Counter hook with an initial value and increment/decrement.
 *
 * @param initialValue initial counter value. Default: `0`
 *
 * ## Example
 *
 * ```js
 * const Component = () => {
 *   const [count, { increment, decrement, setCount }] = useCounter(0);
 *
 *   return (
 *     <div>
 *       <div>count: {count}</div>
 *
 *       <button onClick={() => increment()}> +1 </button>
 *       <button onClick={() => decrement()}> -1 </button>
 *       <button onClick={() => increment(5)}> +5 </button>
 *       <button onClick={() => decrement(5)}> -5 </button>
 *       <button onClick={() => setCount(0)}> set 0 </button>
 *     </div>
 *   );
 * }
 * ```
 */
export function useCounter(initialValue: number | (() => number) = 0): [number, Actions] {
  const [count, setCount] = React.useState(initialValue);

  const actions = React.useMemo(
    () => ({
      increment: (delta = 1) => setCount((x) => x + delta),
      decrement: (delta = 1) => setCount((x) => x - delta),
      setCount,
    }),
    [],
  );

  return [count, actions];
}
