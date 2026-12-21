import type { HTMLAttributes } from 'react';
import { classNames } from '@spaces-ui/utils';
import { AppRoot, type AppRootProps } from '../../components/AppRoot/AppRoot';
import { TEST_CLASS_NAMES } from './constants';

export type AppDefaultWrapperProps = AppRootProps & {
  /* Remove the background for screenshots */
  disableBackground?: boolean | undefined;
  /* Remove the decorative elements around children: border */
  disableDecorations?: boolean | undefined;
  /* For customizing the inner wrapper */
  slotProps?:
    | {
        inner?: HTMLAttributes<HTMLDivElement> | undefined;
      }
    | undefined;
};

export const AppDefaultWrapper = ({
  mode = 'embedded',
  className,
  children,
  disableBackground,
  disableDecorations,
  slotProps,
  ...restProps
}: AppDefaultWrapperProps) => {
  const { style, ...innerRest } = slotProps?.inner ?? {};

  return (
    <AppRoot
      mode={mode}
      className={classNames(TEST_CLASS_NAMES.APP_ROOT, className)}
      {...restProps}
    >
      <div
        style={{
          ...style,

          ...(disableDecorations
            ? undefined
            : {
                border: '8px solid var(--playwright-border)',
              }),

          ...(disableBackground
            ? undefined
            : {
                backgroundColor: 'var(--playwright-background)',
              }),
        }}
        {...innerRest}
      >
        {children}
      </div>
    </AppRoot>
  );
};
