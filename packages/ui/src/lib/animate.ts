import { canUseDOM } from './dom';

/**
 * Function for js animation
 * @param {number} duration
 * @param {function} timing animation timing function
 * @param {function} draw callback that receives the progress [0, 1]
 * @returns {void}
 */
export type TimingInterface = (timeFraction: number) => number;

export type DrawInterface = (progress: number) => void;

export interface AnimateArgumentsInterface {
  duration: number;
  timing: TimingInterface;
  draw: DrawInterface;
  animationQueue: VoidFunction[];
  scheduleFrame?: (callback: FrameRequestCallback) => void;
}

export function animate({
  duration,
  timing,
  draw,
  animationQueue = [],
  scheduleFrame,
}: AnimateArgumentsInterface): void {
  if (!canUseDOM) {
    return;
  }

  const requestFrame = scheduleFrame ?? requestAnimationFrame;
  let start: number | undefined;

  requestFrame(function animate(time: number): void {
    start ??= time;
    const timeFraction = duration <= 0 ? 1 : Math.min((time - start) / duration, 1);

    const progress = timing(timeFraction);

    draw(progress);

    if (timeFraction < 1) {
      requestFrame(animate);
      return;
    }
    animationQueue.shift();
    if (animationQueue.length > 0) {
      animationQueue[0]();
    }
  });
}
