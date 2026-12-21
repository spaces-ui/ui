import type * as React from 'react';
import type { HasRootRef } from '../../../types';
import type { ImageBaseExpectedIconProps } from '../types';

export interface ImageBaseOverlayCommonProps
  extends React.AriaAttributes,
    HasRootRef<HTMLDivElement> {
  /**
   * Sets the theme.
   *
   * > Taken from the `appearance` parameter of `ConfigProvider` by default.
   */
  theme?: 'dark' | 'light' | undefined;
  /**
   * Determines how the overlay is shown.
   *
   * - `"on-hover"` – on mouse pointer hover.
   * - `"always"` – always shown.
   *
   * > By default it depends on whether the user has a mouse.
   * > This is detected with a double render, so on devices without a mouse
   * > the overlay appears no earlier than the second render.
   * > If this matters (for example with SSR), set `visibility` explicitly or use
   * > [AdaptivityProvider](https://spaces-ui.github.io/ui/components/adaptivity-provider/) to set `hasPointer` explicitly.
   */
  visibility?: 'on-hover' | 'always' | undefined;
  /**
   * `className` for the component.
   */
  className?: string | undefined;
}

export interface ImageBaseOverlayInteractiveProps extends ImageBaseOverlayCommonProps {
  /**
   * Element interaction handler.
   */
  onClick: React.MouseEventHandler<HTMLElement>;
  /**
   * Takes an icon.
   *
   *
   * > 📝 The size needed for `<ImageBase size={...} />` can be found with `getOverlayIconSizeByImageBaseSize()`.
   *
   * > Prefer icons from `@spaces-ui/icons`.
   *
   * > 📊️ If you pass a custom icon, name it with the `Icon<size><name>` pattern, or
   * > make sure it receives the `width` parameter. Then we can log a hint to the console about whether you
   * > used the right icon size.
   */
  children: React.ReactElement<ImageBaseExpectedIconProps>;
}

export interface ImageBaseOverlayNonInteractiveProps extends ImageBaseOverlayCommonProps {
  /**
   * By default the component itself is an interactive element. Passing `'undefined'` or omitting this parameter disables
   * that behavior, so you can pass separate interactive elements in `children`.
   */
  onClick?: undefined;
  /**
   * Content.
   */
  children: React.ReactNode;
}
