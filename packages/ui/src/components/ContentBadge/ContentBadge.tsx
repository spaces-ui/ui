'use client';

import * as React from 'react';
import { classNames } from '@spaces-ui/utils';
import { getRequiredValueByKey } from '../../helpers/getValueByKey';
import { useAdaptivity } from '../../hooks/useAdaptivity';
import { defineComponentDisplayNames } from '../../lib/react/defineComponentDisplayNames';
import type { CSSCustomProperties, HTMLAttributesWithRootRef } from '../../types';
import { Tappable } from '../Tappable/Tappable';
import { captionClassNames } from '../Typography/Caption/helpers';
import { footnoteClassNames } from '../Typography/Footnote/helpers';
import { type TypographyProps, weightClassNames } from '../Typography/Typography';
import { ContentBadgeContext } from './ContentBadgeContext';
import { ContentBadgeIconSlot } from './ContentBadgeIconSlot';
import type { ContentBadgeModeType, ContentBadgeSizeType } from './types';
import styles from './ContentBadge.module.css';

type ContentBadgePresetAppearance =
  | 'accent'
  | 'neutral'
  | 'accent-green'
  | 'accent-red'
  | 'overlay';

type ContentBadgeCustomAppearance = `var(--${string})` | `#${string}`;

export type ContentBadgeAppearance = ContentBadgePresetAppearance | ContentBadgeCustomAppearance;

const modeClassNames: Record<ContentBadgeModeType, string> = {
  primary: styles.modePrimary,
  secondary: styles.modeSecondary,
  outline: styles.modeOutline,
};

const appearanceClassNames: Record<
  ContentBadgePresetAppearance,
  Record<ContentBadgeModeType, string>
> = {
  'accent': {
    primary: styles.primaryAccent,
    secondary: styles.secondaryAccent,
    outline: styles.outlineAccent,
  },
  'neutral': {
    primary: styles.primaryNeutral,
    secondary: styles.secondaryNeutral,
    outline: styles.outlineNeutral,
  },
  'accent-green': {
    primary: styles.primaryAccentGreen,
    secondary: styles.secondaryAccentGreen,
    outline: styles.outlineAccentGreen,
  },
  'accent-red': {
    primary: styles.primaryAccentRed,
    secondary: styles.secondaryAccentRed,
    outline: styles.outlineAccentRed,
  },
  'overlay': {
    primary: styles.primaryOverlay,
    secondary: styles.secondaryOverlay,
    outline: styles.outlineOverlay,
  },
};

const sizeClassNames = {
  s: styles.sizeS,
  m: styles.sizeM,
  l: styles.sizeL,
};

const isPresetAppearance = (
  appearance: ContentBadgeAppearance,
): appearance is ContentBadgePresetAppearance => appearance in appearanceClassNames;

const resolveAppearance = (
  appearance: ContentBadgeAppearance,
  mode: ContentBadgeModeType,
): [CSSCustomProperties | undefined, string | undefined] => {
  if (isPresetAppearance(appearance)) {
    return [undefined, appearanceClassNames[appearance][mode]];
  }

  return [
    getRequiredValueByKey<CSSCustomProperties>(mode, {
      primary: {
        '--spaces_internal_ContentBadge--background': appearance,
        '--spaces_internal_ContentBadge--color': 'var(--spaces--color_text_contrast)',
        '--spaces_internal_ContentBadge--iconColor': 'var(--spaces--color_icon_contrast)',
      },
      secondary: {
        '--spaces_internal_ContentBadge--color': appearance,
        '--spaces_internal_ContentBadge--iconColor': appearance,
        '--spaces_internal_ContentBadge--background': appearance,
        '--spaces_internal_ContentBadge--backgroundOpacity': '0.16',
      },
      outline: {
        '--spaces_internal_ContentBadge--color': appearance,
        '--spaces_internal_ContentBadge--iconColor': appearance,
        '--spaces_internal_ContentBadge--borderColor': appearance,
      },
    }),
    undefined,
  ];
};

export interface ContentBadgeProps
  extends HTMLAttributesWithRootRef<HTMLDivElement>,
    Pick<TypographyProps, 'weight'> {
  /**
   * Display style.
   */
  mode?: ContentBadgeModeType | undefined;
  /**
   * Color.
   *
   * Besides the preset values, accepts a custom color as
   * a CSS variable (`var(--my-token)`) or HEX (`#RRGGBB`).
   *
   * How a custom color applies per mode:
   *
   * - `mode="primary"` — background = the custom color, text/icon = `--spaces--color_text_contrast` / `--spaces--color_icon_contrast`;
   * - `mode="secondary"` — background = the custom color at 16% opacity (as a separate layer), text and icon = the custom color;
   * - `mode="outline"` — border, text and icon = the custom color.
   */
  appearance?: ContentBadgeAppearance | undefined;
  /**
   * Makes the corner radius closer to a circle.
   *
   * > Note: ignored with size="s".
   */
  capsule?: boolean | undefined;
  /**
   * Defines the paddings and text size.
   *
   * Icon sizes in the `<ContentBadge.IconSlot />` slot:
   *
   * - size="s" – ⚠️ icons are not supported;
   * - size="m" – `16x16` for a **single** icon, `12x12` otherwise;
   * - size="l" – `20x20` for a **single** icon, `16x16` otherwise.
   */
  size?: ContentBadgeSizeType | undefined;
}

/**
 * A component for adding text or icon badges. Usually placed
 * on top of or next to other elements.
 *
 * Use `ContentBadge.IconSlot` to place icons inside `ContentBadge`.
 *
 * @since 6.1.0
 * @see https://spaces-ui.github.io/ui/components/content-badge
 */
export const ContentBadge: React.FC<ContentBadgeProps> & {
  IconSlot: typeof ContentBadgeIconSlot;
  /**
   * @deprecated Since 7.3.4. Use `IconSlot`.
   */
  SlotIcon: typeof ContentBadgeIconSlot;
} = ({
  appearance = 'accent',
  mode = 'primary',
  capsule,
  size = 'm',
  weight = '2',
  children,
  ...restProps
}: ContentBadgeProps) => {
  const { density = 'none' } = useAdaptivity();
  const typographyClassNames =
    size === 'l' ? footnoteClassNames(density) : captionClassNames(density);

  const [appearanceStyles, appearanceClassName] = resolveAppearance(appearance, mode);

  return (
    <Tappable
      baseClassName={classNames(
        styles.host,
        size !== 's' && capsule && styles.capsule,
        modeClassNames[mode],
        appearanceClassName,
        sizeClassNames[size],
        typographyClassNames,
        weightClassNames(weight),
      )}
      baseStyle={appearanceStyles}
      DefaultComponent="span"
      hoverMode="opacity"
      activeMode="opacity"
      {...restProps}
    >
      <ContentBadgeContext.Provider
        value={{ isSingleChild: React.Children.count(children) === 1, size }}
      >
        {children}
      </ContentBadgeContext.Provider>
    </Tappable>
  );
};

ContentBadge.IconSlot = ContentBadgeIconSlot;
ContentBadge.SlotIcon = ContentBadgeIconSlot;

if (process.env.NODE_ENV !== 'production') {
  defineComponentDisplayNames(ContentBadge.IconSlot, 'ContentBadge.IconSlot');
  defineComponentDisplayNames(ContentBadge.SlotIcon, 'ContentBadge.SlotIcon');
}
