import type * as React from 'react';
import { classNames, hasReactNode, isPrimitiveReactNode } from '@spaces-ui/utils';
import type { HasComponent, HasRender, HTMLAttributesWithRootRef } from '../../types';
import { RootComponent } from '../RootComponent/RootComponent';
import { Caption } from '../Typography/Caption/Caption';
import { Footnote } from '../Typography/Footnote/Footnote';
import { Headline } from '../Typography/Headline/Headline';
import { Paragraph } from '../Typography/Paragraph/Paragraph';
import { Subhead } from '../Typography/Subhead/Subhead';
import { Title } from '../Typography/Title/Title';
import styles from './Header.module.css';
import groupStylesGlobal from '../Group/Group.global.module.css';

export interface HeaderProps
  extends HTMLAttributesWithRootRef<HTMLElement>,
    HasComponent,
    HasRender<HTMLElement> {
  /**
   * Component size.
   */
  size?: 's' | 'm' | 'l' | 'xl' | undefined;
  /**
   * Caption below the main text.
   */
  subtitle?: React.ReactNode | undefined;
  /**
   * Sets the element type that wraps subtitle.
   */
  subtitleComponent?: React.ElementType | undefined;
  /**
   * Icons, text and Link are allowed.
   */
  after?: React.ReactNode | undefined;
  /**
   * Text and Indicator are allowed.
   */
  indicator?: React.ReactNode | undefined;
  /**
   * Allows the text to span several lines.
   */
  multiline?: boolean | undefined;
  /**
   * Icon on the left (28px recommended).
   */
  before?: React.ReactNode | undefined;
  /**
   * Icon to the left of title (16px recommended).
   */
  beforeTitle?: React.ReactNode | undefined;
  /**
   * Icon to the right of title (16px recommended).
   */
  afterTitle?: React.ReactNode | undefined;
  /**
   * Icon to the left of subtitle (12px recommended).
   */
  beforeSubtitle?: React.ReactNode | undefined;
  /**
   * Icon to the right of subtitle (12px recommended).
   */
  afterSubtitle?: React.ReactNode | undefined;
}

const sizeClassNames: Record<Exclude<HeaderProps['size'], undefined>, string> = {
  s: styles.sizeS,
  m: styles.sizeM,
  l: styles.sizeL,
  xl: styles.sizeXl,
};

type HeaderContentProps = Pick<HeaderProps, 'children' | 'size' | 'className'> & HasComponent;

const HeaderContent = ({ size, ...restProps }: HeaderContentProps) => {
  switch (size) {
    case 'xl':
      return <Title level="2" weight="1" {...restProps} />;
    case 'l':
      return <Title level="3" weight="1" {...restProps} />;
    case 'm':
      return <Headline {...restProps} />;
    case 's':
      return <Footnote caps weight="1" {...restProps} />;
  }

  return null;
};

const Subtitle: React.FC<
  Pick<HeaderProps, 'multiline' | 'subtitleComponent' | 'size'> & { children: React.ReactNode }
> = ({ subtitleComponent, children, multiline, size }) => {
  const SubtitleElement = size === 'm' || size === 's' ? Caption : Subhead;
  return (
    <SubtitleElement
      className={classNames(styles.subtitle, multiline && styles.contentMultiline)}
      Component={subtitleComponent}
    >
      {children}
    </SubtitleElement>
  );
};

/**
 * @see https://spaces-ui.github.io/ui/components/group#header
 */
export const Header = ({
  size = 'm',
  Component = 'h2',
  children,
  subtitle,
  subtitleComponent = 'span',
  indicator,
  after,
  multiline,
  before,
  beforeTitle,
  afterTitle,
  beforeSubtitle,
  afterSubtitle,
  ...restProps
}: HeaderProps): React.ReactNode => {
  return (
    <RootComponent
      {...restProps}
      baseClassName={classNames(
        styles.host,
        groupStylesGlobal.groupNestedHeader,
        (size === 'm' || size === undefined) && groupStylesGlobal.groupNestedHeaderSizeM,
        sizeClassNames[size],
        isPrimitiveReactNode(indicator) && styles.pi,
      )}
    >
      {before && (
        <div className={classNames(styles.before, subtitle && styles.beforeWithSubtitle)}>
          {before}
        </div>
      )}
      <div className={styles.main}>
        <HeaderContent className={styles.content} Component={Component} size={size}>
          {beforeTitle && <div className={styles.contentBefore}>{beforeTitle}</div>}
          <span className={classNames(styles.contentIn, multiline && styles.contentMultiline)}>
            {children}
          </span>
          {afterTitle && <div className={styles.contentAfter}>{afterTitle}</div>}
          {hasReactNode(indicator) && (
            <Footnote className={styles.indicator} weight="2">
              {indicator}
            </Footnote>
          )}
        </HeaderContent>
        {hasReactNode(subtitle) && (
          <div className={styles.subtitleWrapper}>
            {beforeSubtitle && <div className={styles.subtitleBefore}>{beforeSubtitle}</div>}
            <Subtitle multiline={multiline} subtitleComponent={subtitleComponent} size={size}>
              {subtitle}
            </Subtitle>
            {afterSubtitle && <div className={styles.subtitleAfter}>{afterSubtitle}</div>}
          </div>
        )}
      </div>

      {hasReactNode(after) && (
        <Paragraph className={styles.after} Component="span">
          {after}
        </Paragraph>
      )}
    </RootComponent>
  );
};
