import type { InitialsAvatarNumberGradients } from '../components/Avatar/Avatar';

/**
 * Calculates the InitialsAvatar color from the given object id
 */
export function calcInitialsAvatarColor(objectId: number): InitialsAvatarNumberGradients {
  return ((objectId % 6) + 1) as InitialsAvatarNumberGradients;
}
