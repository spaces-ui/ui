import { type HasRootRef } from '../../types';
import { RootComponent } from '../RootComponent/RootComponent';

/**
 * Returns the icon class.
 */
export function iconClassName(size: number) {
  return `spacesIcon spacesIcon--${size} spacesIcon--w-${size} spacesIcon--h-${size}`;
}

interface SvgIconProps extends React.ComponentPropsWithoutRef<'svg'>, HasRootRef<SVGElement> {
  /**
   * Icon size.
   */
  size: number;
}

export function SvgIcon({ size, children, ...restProps }: SvgIconProps) {
  return (
    <RootComponent
      Component="svg"
      baseClassName={iconClassName(size)}
      aria-hidden="true"
      width={size}
      height={size}
      {...restProps}
    >
      {children}
    </RootComponent>
  );
}
