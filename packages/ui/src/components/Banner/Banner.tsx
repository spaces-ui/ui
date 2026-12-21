'use client';

import * as React from 'react';
import { Icon24Cancel, Icon24Chevron, Icon24Dismiss, Icon24DismissDark } from '@spaces-ui/icons';
import { classNames, hasReactNode } from '@spaces-ui/utils';
import { useColorScheme } from '../../hooks/useColorScheme';
import { usePlatform } from '../../hooks/usePlatform';
import { IconButton } from '../IconButton/IconButton';
import { Tappable, type TappableOmitProps } from '../Tappable/Tappable';
import { Headline } from '../Typography/Headline/Headline';
import { Paragraph } from '../Typography/Paragraph/Paragraph';
import { Subhead } from '../Typography/Subhead/Subhead';
import { Text } from '../Typography/Text/Text';
import { Title } from '../Typography/Title/Title';
import styles from './Banner.module.css';
import stylesFormStatusGlobal from '../FormStatus/FormStatus.global.module.css';

export interface BannerProps extends Omit<TappableOmitProps, 'title' | 'size'> {
  /**
   * Banner type.
   */
  mode?: 'tint' | 'image' | undefined;
  /**
   * Banner size.
   */
  size?: 's' | 'm' | undefined;
  /**
   * Action type on the right side of the banner.
   *
   * - `dismiss` – shows a cross icon; clicking it calls `onDismiss`.
   * - `chevron` – shows a chevron icon, implying that clicking the banner navigates somewhere.
   */
  after?: 'dismiss' | 'chevron' | React.ReactNode | undefined;
  /**
   * Called when the cross icon is clicked with `after="dismiss"`.
   */
  onDismiss?: React.MouseEventHandler<HTMLButtonElement> | undefined;
  /**
   * Close button text. Makes the button accessible to assistive technologies.
   */
  dismissLabel?: string | undefined;
  /**
   * Content shown on the left side of the banner.
   */
  before?: React.ReactNode | undefined;
  /**
   * Title.
   */
  title?: React.ReactNode | undefined;
  /**
   * Subtitle.
   */
  subtitle?: React.ReactNode | undefined;
  /**
   * Additional banner subtitle.
   */
  extraSubtitle?: React.ReactNode | undefined;
  /**
   * With `mode="image"`.
   *
   * - `light` – a light background image is used, the banner text is dark.
   * - `dark` – a dark background image is used, the text is light.
   * - `auto` - the background and text colors depend on the app color scheme.
   */
  imageTheme?: 'light' | 'dark' | 'auto' | undefined;
  /**
   * With `mode="image"`.
   *
   * Element to style with a color and/or background. It is stretched to 100% of the banner width and height.
   */
  background?: React.ReactNode | undefined;
  /**
   * Action buttons. Takes [`Button`](https://spaces-ui.github.io/ui/components/button).
   *
   * - In `tint` mode or `image` mode with a light background, use only with:
   *    - `mode="primary"`
   *    - `mode="secondary"`
   * - In `image` mode with a dark background, use with:
   *    - `appearance="overlay"`.
   *
   * For a set of buttons, use [`ButtonGroup`](https://spaces-ui.github.io/ui/components/button-group) with:
   *
   * - `gap="m" mode="horizontal" stretched`
   * - `gap="m" mode="vertical" stretched`.
   */
  actions?: React.ReactNode | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/banner
 */
export const Banner = ({
  mode = 'tint',
  imageTheme: imageThemeProp = 'auto',
  size = 's',
  before,
  after: afterProp,
  title,
  subtitle,
  extraSubtitle,
  children,
  background,
  actions,
  onDismiss,
  dismissLabel = 'Hide',
  Component,
  ...restProps
}: BannerProps): React.ReactNode => {
  const platform = usePlatform();
  const colorScheme = useColorScheme();

  const imageTheme = imageThemeProp === 'auto' ? colorScheme : imageThemeProp;

  const HeaderTypography = size === 'm' ? Title : Headline;
  const SubheadTypography = size === 'm' ? Text : Subhead;

  const IconDismissIOS = mode === 'image' ? Icon24DismissDark : Icon24Dismiss;

  const content = (
    <>
      {mode === 'image' && background && (
        <div aria-hidden className={styles.bg}>
          {background}
        </div>
      )}

      {before && <div className={styles.before}>{before}</div>}

      <div className={styles.content}>
        {hasReactNode(title) && (
          <HeaderTypography Component="div" weight="2" level={size === 'm' ? '2' : '1'}>
            {title}
          </HeaderTypography>
        )}
        {hasReactNode(subtitle) && (
          <SubheadTypography
            Component="div"
            className={classNames(styles.subtitle, stylesFormStatusGlobal.formStatusSubtitle)}
          >
            {subtitle}
          </SubheadTypography>
        )}
        {hasReactNode(extraSubtitle) && (
          <Paragraph Component="div" className={styles.extraSubtitle}>
            {extraSubtitle}
          </Paragraph>
        )}
        {hasReactNode(actions) && React.Children.count(actions) > 0 && (
          <div className={styles.actions}>{actions}</div>
        )}
      </div>
    </>
  );

  const afterMap: Record<string, React.ReactNode> = {
    chevron: <Icon24Chevron className={styles.chevron} />,
    dismiss: (
      <IconButton
        label={dismissLabel}
        className={styles.dismiss}
        onClick={onDismiss}
        hoverMode="opacity"
        hasActive={false}
      >
        {platform === 'ios' ? <IconDismissIOS /> : <Icon24Cancel />}
      </IconButton>
    ),
  };

  const getAfterContent = () => {
    if (typeof afterProp === 'string') {
      return afterMap[afterProp] || afterProp;
    }
    return afterProp;
  };

  const after = afterProp && <div className={styles.after}>{getAfterContent()}</div>;

  const isClickable = restProps.onClick || restProps.onClickCapture || restProps.href;

  return (
    <Tappable
      Component={Component || (!isClickable ? 'section' : undefined)}
      activeMode={platform === 'ios' ? 'opacity' : 'background'}
      baseClassName={classNames(
        styles.host,
        stylesFormStatusGlobal.formStatusBanner,
        platform === 'ios' && styles.ios,
        mode === 'image' && styles.modeImage,
        size === 'm' && styles.sizeM,
        mode === 'image' && imageTheme === 'dark' && styles.inverted,
      )}
      {...restProps}
    >
      {content}
      {after}
    </Tappable>
  );
};
