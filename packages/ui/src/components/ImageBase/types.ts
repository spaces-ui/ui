export const imageBaseSizes = [16, 20, 24, 28, 32, 36, 40, 44, 48, 56, 64, 72, 80, 88, 96] as const;

export type ImageBaseSize = (typeof imageBaseSizes)[number];

export type ImageBaseExpectedIconProps = {
  /**
   * Icon width.
   */
  width?: number | undefined;
  /**
   * Icon height.
   */
  height?: number | undefined;
  /**
   * ClassName for the icon.
   */
  className?: string | undefined;
};

export interface ImageBaseContextProps {
  /**
   * Image size.
   */
  size: ImageBaseSize | number;
  /**
   * `mouseOver` event handlers.
   */
  onMouseOverHandlers: VoidFunction[];
  /**
   * `mouseOut` event handlers.
   */
  onMouseOutHandlers: VoidFunction[];
}
