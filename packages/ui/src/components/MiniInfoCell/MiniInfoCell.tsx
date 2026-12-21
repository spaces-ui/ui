import * as React from 'react';
import { Icon16Chevron } from '@spaces-ui/icons';
import { classNames, hasReactNode } from '@spaces-ui/utils';
import type { RootComponentProps } from '../RootComponent/RootComponent';
import { Tappable, type TappableOmitProps } from '../Tappable/Tappable';
import { Paragraph } from '../Typography/Paragraph/Paragraph';
import styles from './MiniInfoCell.module.css';

const stylesMode = {
  add: styles.modeAdd,
  accent: styles.modeAccent,
  more: styles.modeMore,
};

const stylesTextWrap = {
  nowrap: styles.textWrapNowrap,
  full: styles.textWrapFull,
  short: styles.textWrapShort,
};

export interface MiniInfoCellProps
  extends Pick<
      TappableOmitProps,
      'hoverMode' | 'activeMode' | 'hovered' | 'activated' | 'hasHover' | 'hasActive'
    >,
    RootComponentProps<HTMLElement> {
  /**
   * Icon on the left.<br />
   * Size 20 icons are recommended.
   */
  before?: React.ReactNode | undefined;

  /**
   * Content on the right.<br />
   * `<UsersStack size="s" />` or `<Avatar size={24} />`.
   */
  after?: React.ReactNode | undefined;

  /**
   * Cell type:
   *
   * - `base` – a basic cell with a gray icon and gray text.<br />
   * You can pass a `Link` to visually turn part of the text into a link.
   * - `add` – a cell type showing that interacting with it adds something.
   * - `more` – interacting with such a cell opens detailed information.
   */
  mode?: 'base' | 'accent' | 'add' | 'more' | undefined;

  /**
   * Text display type:
   *
   * - `nowrap` – on one line; the text does not wrap and is truncated.
   * - `short` – at most 3 lines are shown, the rest is truncated.
   * - `full` – the text is shown in full. In the design this prop is called `multiline`.
   */
  textWrap?: 'nowrap' | 'short' | 'full' | undefined;

  /**
   * Pass `true` if clicking the cell is supposed to navigate.
   */
  chevron?: boolean | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/mini-info-cell
 */
export const MiniInfoCell = ({
  before,
  after,
  children,
  mode = 'base',
  textWrap = 'nowrap',
  chevron = false,
  ...restProps
}: MiniInfoCellProps): React.ReactNode => {
  const cellClasses = classNames(
    styles.host,
    stylesTextWrap[textWrap],
    mode !== 'base' && stylesMode[mode],
  );

  const cellContent = (
    <React.Fragment>
      {hasReactNode(before) && <span className={styles.before}>{before}</span>}
      <div className={styles.middle}>
        <Paragraph className={styles.content} weight={mode === 'more' ? '2' : undefined}>
          {children}
        </Paragraph>
        {chevron && <Icon16Chevron />}
      </div>
      {hasReactNode(after) && <span className={styles.after}>{after}</span>}
    </React.Fragment>
  );

  return (
    <Tappable {...restProps} baseClassName={cellClasses}>
      {cellContent}
    </Tappable>
  );
};
