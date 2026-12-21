'use client';

import type * as React from 'react';
import { classNames, isPrimitiveReactNode } from '@spaces-ui/utils';
import { usePlatform } from '../../hooks/usePlatform';
import { hasAccessibleName } from '../../lib/accessibility';
import { COMMON_WARNINGS, warnOnce } from '../../lib/warnOnce';
import { Tappable, type TappableOmitProps } from '../Tappable/Tappable';
import { Text } from '../Typography/Text/Text';
import { Title } from '../Typography/Title/Title';
import stylesGlobal from './PanelHeaderButton.global.module.css';
import styles from './PanelHeaderButton.module.css';

const platformClassNames = {
  ios: classNames(styles.ios, stylesGlobal.panelHeaderButtonIos),
  android: styles.android,
  web: classNames(styles.web, stylesGlobal.panelHeaderButtonWeb),
};

const defaultHoverMode = {
  ios: 'background',
  android: 'background',
  web: stylesGlobal.panelHeaderButtonHover,
};

const defaultActiveMode = {
  ios: 'opacity',
  android: 'background',
  web: stylesGlobal.panelHeaderButtonActive,
};

export interface PanelHeaderButtonProps extends Omit<TappableOmitProps, 'label'> {
  /**
   * Marks the button as primary
   * Affects the button styling.
   */
  primary?: boolean | undefined;
  /**
   * Button text or content.
   */
  label?: React.ReactNode | undefined; // TODO (next major): add an indicator prop to separate the cases.
}

interface ButtonTypographyProps extends React.AllHTMLAttributes<HTMLElement> {
  /**
   * Marks the button as primary
   * Inherited from PanelHeaderButtonProps['primary'].
   */
  primary?: PanelHeaderButtonProps['primary'] | undefined;
}

const ButtonTypography = ({ primary, children }: ButtonTypographyProps) => {
  const platform = usePlatform();

  if (platform === 'ios') {
    return (
      <Title Component="span" level="3" weight={primary ? '1' : '3'}>
        {children}
      </Title>
    );
  }

  return <Text weight={platform === 'web' ? undefined : '2'}>{children}</Text>;
};

const warn = warnOnce('PanelHeaderButton');

/**
 * @see https://spaces-ui.github.io/ui/components/panel-header#panel-header-button
 */
export const PanelHeaderButton = ({
  children,
  primary = false,
  label,
  activeEffectDelay = 200,
  hoverMode,
  activeMode,
  ...restProps
}: PanelHeaderButtonProps): React.ReactNode => {
  const isPrimitive = isPrimitiveReactNode(children);
  const isPrimitiveLabel = isPrimitiveReactNode(label);
  const platform = usePlatform();

  if (process.env.NODE_ENV === 'development') {
    /* istanbul ignore next: a dev mode check; hasAccessibleName() is tested in lib/accessibility.test.tsx */
    const isAccessible = hasAccessibleName({
      children: [children, label],
      ...restProps,
    });

    if (!isAccessible) {
      warn(COMMON_WARNINGS.a11y[restProps.href ? 'link-name' : 'button-name'], 'error');
    }
  }
  const elements = [label, children].filter((item) => !!item);

  const onlyPrimitive = elements.length === 1 && isPrimitiveReactNode(elements[0]);

  return (
    <Tappable
      Component={restProps.href ? 'a' : 'button'}
      activeEffectDelay={activeEffectDelay}
      hoverMode={hoverMode ? hoverMode : defaultHoverMode[platform]}
      activeMode={activeMode ? activeMode : defaultActiveMode[platform]}
      {...restProps}
      baseClassName={classNames(
        styles.host,
        stylesGlobal.panelHeaderButtonHost,
        platformClassNames.hasOwnProperty(platform)
          ? platformClassNames[platform]
          : platformClassNames.android,
        onlyPrimitive && styles.primitive,
        !isPrimitive && !isPrimitiveLabel && styles.notPrimitive,
      )}
    >
      {isPrimitive ? <ButtonTypography primary={primary}>{children}</ButtonTypography> : children}
      {isPrimitiveLabel ? (
        <ButtonTypography primary={primary} className={styles.label}>
          {label}
        </ButtonTypography>
      ) : (
        label
      )}
    </Tappable>
  );
};
