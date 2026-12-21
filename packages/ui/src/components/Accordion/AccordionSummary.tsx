'use client';

import * as React from 'react';
import { Icon24ChevronDown, Icon24ChevronUp } from '@spaces-ui/icons';
import { callMultiple } from '../../lib/callMultiple';
import { SimpleCell, type SimpleCellProps } from '../SimpleCell/SimpleCell';
import { AccordionContext } from './AccordionContext';
import { AccordionIcon } from './AccordionIcon';

export interface AccordionSummaryProps extends Omit<SimpleCellProps, 'chevron'> {
  /**
   * Icon for expanding the content.
   */
  ExpandIcon?: React.ElementType | undefined;
  /**
   * Icon for collapsing the content.
   */
  CollapseIcon?: React.ElementType | undefined;
  /**
   * Icon position.
   */
  iconPosition?: 'before' | 'after' | 'none' | undefined;
}

export const AccordionSummary = ({
  after,
  before,
  ExpandIcon = Icon24ChevronDown,
  CollapseIcon = Icon24ChevronUp,
  iconPosition = 'after',
  onClick,
  children,
  ...restProps
}: AccordionSummaryProps) => {
  const { expanded, labelId, contentId, onChange } = React.useContext(AccordionContext);

  const icon = (
    // The wrapper is needed for correct spacing in SimpleCell
    <AccordionIcon CollapseIcon={CollapseIcon} ExpandIcon={ExpandIcon} />
  );

  const toggle = () => onChange(!expanded);

  return (
    <SimpleCell
      id={labelId}
      aria-expanded={expanded}
      aria-controls={contentId}
      onClick={callMultiple(toggle, onClick)}
      before={
        <>
          {iconPosition === 'before' && icon}
          {before}
        </>
      }
      after={
        <>
          {after}
          {iconPosition === 'after' && icon}
        </>
      }
      {...restProps}
    >
      {children}
    </SimpleCell>
  );
};
