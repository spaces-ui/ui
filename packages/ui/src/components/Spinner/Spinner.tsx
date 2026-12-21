import * as React from 'react';
import { classNames, hasReactNode } from '@spaces-ui/utils';
import { defineComponentDisplayNames } from '../../lib/react/defineComponentDisplayNames';
import { animationVisibilityDelayStyles } from '../../styles/animationVisibilityDelay';
import type { HTMLAttributesWithRootRef } from '../../types';
import { RootComponent } from '../RootComponent/RootComponent';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';
import { SpinnerAnimation } from './SpinnerAnimation';
import { Icon16Spinner, Icon24Spinner, Icon32Spinner, Icon44Spinner } from './icons';
import styles from './Spinner.module.css';
import stylesDelay from '../../styles/animationVisibilityDelay.module.css';

const spinnerIconMap = {
  s: Icon16Spinner,
  m: Icon24Spinner,
  l: Icon32Spinner,
  xl: Icon44Spinner,
};

export interface SpinnerProps extends HTMLAttributesWithRootRef<HTMLSpanElement> {
  /**
   * Spinner size.
   */
  size?: 's' | 'm' | 'l' | 'xl' | undefined;
  /**
   * Disables the animation.
   */
  disableAnimation?: boolean | undefined;
  /**
   * The color can be set with the parent's color property.
   */
  noColor?: boolean | undefined;
  /**
   * Delays rendering the element by the given number of milliseconds.
   */
  visibilityDelay?: number | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/spinner
 */
// eslint-disable-next-line react/display-name -- defineComponentDisplayNames is used
export const Spinner = React.memo(
  ({
    size = 'm',
    children = 'Loading...',
    disableAnimation = false,
    noColor = false,
    visibilityDelay,
    ...restProps
  }: SpinnerProps) => {
    const SpinnerIcon = spinnerIconMap[size];

    return (
      <RootComponent
        Component="span"
        role="status"
        {...restProps}
        baseClassName={classNames(
          styles.host,
          noColor && styles.noColor,
          visibilityDelay && stylesDelay.visibilityDelay,
        )}
        baseStyle={animationVisibilityDelayStyles(visibilityDelay)}
      >
        <SpinnerIcon>{disableAnimation ? null : <SpinnerAnimation size={size} />}</SpinnerIcon>
        {hasReactNode(children) && <VisuallyHidden>{children}</VisuallyHidden>}
      </RootComponent>
    );
  },
);

if (process.env.NODE_ENV !== 'production') {
  defineComponentDisplayNames(Spinner, 'Spinner');
}
