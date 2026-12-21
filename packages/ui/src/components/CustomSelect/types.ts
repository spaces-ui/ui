import type * as React from 'react';
import type { Alignment, Side } from '../../lib/floating';
import type { CustomSelectOptionProps } from '../CustomSelectOption/CustomSelectOption';
import type { SelectValue } from '../NativeSelect/NativeSelect';

/* eslint-disable jsdoc/require-jsdoc */
export type MousePosition = {
  x: React.MouseEvent['clientX'];
  y: React.MouseEvent['clientY'];
};
/* eslint-enable jsdoc/require-jsdoc */

export interface CustomSelectOptionInterface {
  /**
   * Value.
   */
  value: Exclude<SelectValue, null>;
  /**
   * Displayed text.
   */
  label: React.ReactElement | string;
  /**
   * Disables interaction with the component.
   */
  disabled?: boolean | undefined;
  [index: string]: any;
}

export interface CustomSelectRenderOption<T extends CustomSelectOptionInterface>
  extends CustomSelectOptionProps {
  /**
   * Option data.
   */
  option: T;
}

type PopupDirectionSide = Extract<Side, 'top' | 'bottom'>;
export type PopupDirection = PopupDirectionSide | `${PopupDirectionSide}-${Alignment}`;
