import type { WarnOnceHandler } from './warnOnce';

export interface NavIdProps {
  /** Unique id of a navigation element (instead of id) */
  nav?: string | undefined;
  id?: string | undefined;
}

export function getNavId(props: NavIdProps, warn?: WarnOnceHandler): string | undefined {
  const id = props.nav || props.id;
  if (process.env.NODE_ENV === 'development' && !id && warn) {
    warn('A navigation element must have a "nav" or "id" prop', 'error');
  }
  return id;
}
