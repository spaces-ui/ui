import type * as React from 'react';

export const DEFAULT_ARROW_WIDTH = 20;
export const DEFAULT_ARROW_HEIGHT = 8;
export const DEFAULT_ARROW_PADDING = 10;

const PLATFORM_HEIGHT = 1;
const ARROW_HEIGHT_WITH_WHITE_SPACE = DEFAULT_ARROW_HEIGHT + PLATFORM_HEIGHT;

/**
 * Arrow for popups.
 *
 * Note 1.
 *
 * In the component, the SVG `<path />` element is an arrow with a 1px rectangular platform. The platform
 * fixes the white line between the content and the arrow that often appears when
 * the page is zoomed.
 *
 * For the fix to work:
 * 1. Add the platform height to the SVG container `height` and `viewBox`.
 * 2. Shift the SVG container by the platform height – done in CSS with `translateY(1px)`.
 *
 * This fixes a rendering artifact at some zoom levels.
 *
 * @since 7.0.0
 */
export const DefaultIcon = (props: React.SVGAttributes<SVGSVGElement>): React.ReactNode => {
  return (
    <svg
      width={DEFAULT_ARROW_WIDTH}
      height={ARROW_HEIGHT_WITH_WHITE_SPACE}
      viewBox={`0 0 ${DEFAULT_ARROW_WIDTH} ${ARROW_HEIGHT_WITH_WHITE_SPACE}`}
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path d="M10 0c3 0 6 8 10 8v1H0V8c3.975 0 7-8 10-8Z" fill="currentColor" />
    </svg>
  );
};
