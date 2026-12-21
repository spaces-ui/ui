/**
 * Generates an array with a range of numbers.
 */
export function range(from: number, to: number, step = 1): number[] {
  const direction = from < to ? 1 : -1;
  const distance = Math.abs(from - to) + 1;
  const arrayLength = Math.ceil(distance / step);

  const arr = Array<number>(arrayLength);
  for (let index = 0; index < arr.length; index++) {
    arr[index] = from + index * step * direction;
  }

  return arr;
}
/**
 * Generates an array with a range of numbers in ascending order.
 * If `from` is less than `to`, an empty array is returned.
 */
export function rangeIncrement(from: number, to: number, step = 1): number[] {
  if (from > to) {
    return [];
  }

  return range(from, to, step);
}

export function inRange(number: number, from: number, to: number) {
  return number >= from && number <= to;
}
