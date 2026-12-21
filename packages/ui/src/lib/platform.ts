/**
 * android - the base platform
 * ios - the platform adapted to ios
 * web - the platform for the desktop web
 */

import { type BrowserInfo, computeBrowserInfo } from './browser';

export const Platform = {
  ANDROID: 'android',
  IOS: 'ios',
  WEB: 'web',
} as const;

export type PlatformType = 'android' | 'ios' | 'web';

export function platform(browserInfo?: BrowserInfo): PlatformType {
  if (!browserInfo) {
    browserInfo = computeBrowserInfo();
  }

  return browserInfo.system === 'ios' ? 'ios' : 'android';
}
