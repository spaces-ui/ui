import { classNames } from '@spaces-ui/utils';
import type { HTMLAttributesWithRootRef } from '../../../types';
import { RootComponent } from '../../RootComponent/RootComponent';
import styles from './DropZoneGrid.module.css';

const directionStyle = {
  row: styles.row,
  column: styles.column,
};

export interface DropZoneGridProps extends HTMLAttributesWithRootRef<HTMLDivElement> {
  /**
   * Direction of child components.
   */
  direction?: 'row' | 'column' | undefined;
}

export const DropZoneGrid = ({ direction = 'column', ...props }: DropZoneGridProps) => (
  <RootComponent baseClassName={classNames(styles.host, directionStyle[direction])} {...props} />
);
