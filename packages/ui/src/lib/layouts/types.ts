import type { LiteralUnion } from '../../types';

// Type for design system sizes, renamed from GapPresets
export type DesignSystemSize = '2xs' | 'xs' | 's' | 'm' | 'l' | 'xl' | '2xl' | '3xl' | '4xl';

// Global CSS values
export type CSSGlobalValue = 'inherit' | 'initial' | 'unset';

// Keywords for intrinsic sizes
export type CSSIntrinsicSizingKeywords = 'auto' | 'max-content' | 'min-content' | 'fit-content';

export type PositionValue = 'static' | 'relative' | 'absolute' | 'fixed' | 'sticky';

export type OverflowValue = 'visible' | 'hidden' | 'clip' | 'scroll' | 'auto' | CSSGlobalValue;

// Type for spacing
export type PaddingProp = LiteralUnion<
  DesignSystemSize | CSSGlobalValue | 'system',
  number | string
>;
export type MarginProp = LiteralUnion<DesignSystemSize | CSSGlobalValue, number | string>;

// Types for positioning parameters
export type InsetProp = LiteralUnion<DesignSystemSize | CSSGlobalValue | 'auto', number | string>;

// Type for sizes
export type SizeProp = LiteralUnion<CSSGlobalValue | CSSIntrinsicSizingKeywords, number | string>;

// Type for controlling flex properties
export type FlexGrowProp = LiteralUnion<CSSGlobalValue, number>;
export type FlexShrinkProp = LiteralUnion<CSSGlobalValue, number>;
export type FlexBasisProp = LiteralUnion<
  CSSIntrinsicSizingKeywords | 'content' | CSSGlobalValue,
  number | string
>;

type SelfPositionProp = 'start' | 'center' | 'end';

type AlignSelfProp = SelfPositionProp | 'baseline' | 'stretch';
type JustifySelfProp = SelfPositionProp | 'baseline' | 'stretch';

export interface LayoutProps {
  /**
   * Margins on all sides.
   */
  margin?: MarginProp | undefined;
  /**
   * Margins on the inline axis.
   */
  marginInline?: MarginProp | undefined;
  /**
   * Margins on the block axis.
   */
  marginBlock?: MarginProp | undefined;
  /**
   * Inline-start margin.
   */
  marginInlineStart?: MarginProp | undefined;
  /**
   * Inline-end margin.
   */
  marginInlineEnd?: MarginProp | undefined;
  /**
   * Block-start margin.
   */
  marginBlockStart?: MarginProp | undefined;
  /**
   * Block-end margin.
   */
  marginBlockEnd?: MarginProp | undefined;
  /**
   * Paddings on all sides.
   */
  padding?: PaddingProp | undefined;
  /**
   * Paddings on the inline axis.
   */
  paddingInline?: PaddingProp | undefined;
  /**
   * Paddings on the block axis.
   */
  paddingBlock?: PaddingProp | undefined;
  /**
   * Inline-start padding.
   */
  paddingInlineStart?: PaddingProp | undefined;
  /**
   * Inline-end padding.
   */
  paddingInlineEnd?: PaddingProp | undefined;
  /**
   * Block-start padding.
   */
  paddingBlockStart?: PaddingProp | undefined;
  /**
   * Block-end padding.
   */
  paddingBlockEnd?: PaddingProp | undefined;
  /**
   * Element size on the inline axis (the width with a horizontal writing mode).
   */
  inlineSize?: SizeProp | undefined;
  /**
   * Minimum element size on the inline axis (the width with a horizontal writing mode).
   */
  minInlineSize?: Exclude<SizeProp, 'auto'> | undefined;
  /**
   * Maximum element size on the inline axis (the width with a horizontal writing mode).
   */
  maxInlineSize?: Exclude<SizeProp, 'auto'> | undefined;
  /**
   * Element size on the block axis (the height with a horizontal writing mode).
   */
  blockSize?: SizeProp | undefined;
  /**
   * Minimum element size on the block axis (the height with a horizontal writing mode).
   */
  minBlockSize?: SizeProp | undefined;
  /**
   * Maximum element size on the block axis (the height with a horizontal writing mode).
   */
  maxBlockSize?: SizeProp | undefined;
  /**
   * Offset by `top`, `right`, `bottom` and `left` at once.
   */
  inset?: InsetProp | undefined;
  /**
   * Inset on the inline axis (the `left`/`right` properties with a horizontal writing mode).
   */
  insetInline?: InsetProp | undefined;
  /**
   * Inset on the block axis (the `top`/`bottom` properties with a horizontal writing mode).
   */
  insetBlock?: InsetProp | undefined;
  /**
   * Inline-start inset (the `left` property with a horizontal writing mode).
   */
  insetInlineStart?: InsetProp | undefined;
  /**
   * Inline-end inset (the `right` property with a horizontal writing mode).
   */
  insetInlineEnd?: InsetProp | undefined;
  /**
   * Block-start inset (the `top` property with a horizontal writing mode).
   */
  insetBlockStart?: InsetProp | undefined;
  /**
   * Block-end inset (the `bottom` property with a horizontal writing mode).
   */
  insetBlockEnd?: InsetProp | undefined;
  /**
   * Element positioning.
   */
  position?: PositionValue | undefined;
  /**
   * Controls content overflow.
   */
  overflow?: OverflowValue | undefined;
  /**
   * Controls content overflow on the block axis (the `overflow-y` property with a horizontal writing mode).
   */
  overflowBlock?: OverflowValue | undefined;
  /**
   * Controls content overflow on the inline axis (the `overflow-x` property with a horizontal writing mode).
   */
  overflowInline?: OverflowValue | undefined;
  /**
   * How much the element grows relative to other flex items.
   */
  flexGrow?: FlexGrowProp | undefined;
  /**
   * How much the element shrinks relative to other flex items.
   */
  flexShrink?: FlexShrinkProp | undefined;
  /**
   * Initial size of the flex item.
   */
  flexBasis?: FlexBasisProp | undefined;
  /**
   * Sets an alignment different from the parent's, equivalent to `align-self`.
   */
  alignSelf?: AlignSelfProp | undefined;
  /**
   * Sets an alignment different from the parent's, equivalent to `justify-self`.
   */
  justifySelf?: JustifySelfProp | undefined;
}
