import type * as React from 'react';
import type { PlatformType } from './lib/platform';

export type AnyFunction = (...args: any[]) => any;

export type AlignType = 'left' | 'center' | 'right';

export interface HasChildren {
  children?: React.ReactNode | undefined;
}

export type HasDataAttribute = Record<
  `data-${string}`,
  string | number | boolean | undefined | null
>;

export interface HasGetRootRef<T> {
  getRootRef?: React.Ref<T> | undefined;
}

export interface HasRootRef<T> extends HasGetRootRef<T> {
  ref?: React.Ref<T> | undefined;
}

export interface HasRef<T> {
  getRef?: React.Ref<T> | undefined;
}

export interface HasComponent {
  Component?: React.ElementType | undefined;
}

export type HasRender<T> = {
  /**
   * Lets you override the component render, receiving the assembled props
   * (including the computed `className` and `style`). Used instead of `Component`.
   *
   * Lets you combine several components flexibly without creating
   * intermediate DOM nodes and without remounting the subtree on every render.
   */
  render?:
    | ((props: React.AllHTMLAttributes<T> & Omit<HasRootRef<T>, 'ref'>) => React.ReactNode)
    | undefined;
};

export interface HasAlign {
  align?: AlignType | undefined;
}

export interface HasPlatform {
  /**
   * @ignore
   */
  platform?: PlatformType | undefined;
}

export interface Version {
  major: number;
  minor?: number | undefined;
  patch?: number | undefined;
}

/**
 * The type contains attributes that apply only to `<a>`
 *
 * @see {@link https://developer.mozilla.org/en-US/docs/Web/HTML/Element/A &lt;a&gt; - HTML | MDN}
 */
export type AnchorHTMLAttributesOnly = Omit<
  React.AnchorHTMLAttributes<HTMLAnchorElement>,
  keyof React.HTMLAttributes<HTMLAnchorElement>
> &
  React.AriaAttributes;

/**
 * Checks whether a type is a subtype of another.
 *
 * Not implemented in TS.
 *
 * @see {@link https://github.com/microsoft/TypeScript/issues/12936}
 */
export type Exact<A, B> = A extends B ? B : never;

/**
 * Allows specifying css custom properties
 */
export type CSSCustomProperties<T extends string | number | undefined = string> = Record<
  `--${string}`,
  T
>;

// eslint-disable-next-line @typescript-eslint/no-empty-interface
interface Nothing {}

/**
 * Autocompletion for types
 *
 * @example
 * LiteralUnion<'foo' | 'bar', string>
 *
 * @see {@link https://github.com/microsoft/TypeScript/issues/29729}
 */
export type LiteralUnion<Union, Type> = Union | (Type & Nothing);

export type HTMLAttributesWithRootRef<T> = React.HTMLAttributes<T> & HasRootRef<T>;

export type ValuesOfObject<T> = T[keyof T];

export type GetPropsWithFunctionKeys<T> = {
  [K in keyof T]: T[K] extends (...args: any[]) => any ? K : never;
}[keyof T];

export type PickOnlyFunctionProps<T> = Pick<T, GetPropsWithFunctionKeys<T>>;

/**
 * Lets you catch an error if extra props are passed to the component.
 *
 * @example
 * // usage example
 * const nativeProps: HasOnlyExpectedProps<typeof restProps, NativeSelectProps> = restProps;
 *
 * @example
 * // extended example
 * type SelectProps {
 *   mode: string,
 *   multiline: boolean;
 *   selectType?: SelectType | undefined;
 * }
 *
 * type NativeSelectProps {
 *   selectType?: SelectType | undefined;
 * }
 *
 * const selectProps: SelectProps = {
 *   mode: "card",
 *   multiline: true,
 *   selectType: "default",
 * }
 *
 * // an error, since NativeSelectProps has no multiline
 * const {mode, ...restProps} = selectProps;
 * const nativeProps: HasOnlyExpectedProps<typeof restProps, NativeSelectProps> = restProps;
 *
 * // but no error here, since restProps no longer contains multiline
 * const {mode, multiline, ...restProps} = selectProps;
 * const nativeProps: HasOnlyExpectedProps<typeof restProps, NativeSelectProps> = restProps;
 */
export type HasOnlyExpectedProps<Props, ExpectedProps> = {
  [K in keyof Props]: K extends keyof ExpectedProps ? ExpectedProps[K] : never;
};

export type TimeoutId = ReturnType<typeof setTimeout> | null;

export type PartialFields<TYPE, FIELDS extends keyof TYPE> = Omit<TYPE, FIELDS> &
  Partial<Pick<TYPE, FIELDS>>;

export type RequiredFields<TYPE, FIELDS extends keyof TYPE> = Omit<TYPE, FIELDS> &
  Required<Pick<TYPE, FIELDS>>;

export type Elevation = '1' | '2' | '3' | '4';

/**
 * Like Partial, but with an explicit | undefined to support exactOptionalPropertyTypes.
 * Use instead of Partial when exactOptionalPropertyTypes must be supported.
 */
export type PartialWithUndefined<T> = {
  [P in keyof T]?: T[P] | undefined;
};

export type DeepReadonly<T> = Readonly<{
  [K in keyof T]: T[K] extends number | string | symbol // Is it a primitive? Then make it readonly
    ? Readonly<T[K]>
    : // Is it an array of items? Then make the array readonly and the item as well
      T[K] extends any[]
      ? Readonly<DeepReadonly<T[K]>>
      : // It is some other object, make it readonly as well
        DeepReadonly<T[K]>;
}>;

export type DeepWriteable<T> = { -readonly [P in keyof T]: DeepWriteable<T[P]> };

export interface ReadonlyWeakMap<K extends WeakKey, V> extends Pick<WeakMap<K, V>, 'get' | 'has'> {
  readonly [Symbol.toStringTag]: string;
}
