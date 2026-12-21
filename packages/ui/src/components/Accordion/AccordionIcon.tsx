'use client';

import * as React from 'react';
import { Icon24ChevronDown, Icon24ChevronUp } from '@spaces-ui/icons';
import { classNames } from '@spaces-ui/utils';
import { AccordionContext } from './AccordionContext';
import styles from './Accordion.module.css';

export interface AccordionIconProps extends React.ComponentProps<typeof Icon24ChevronUp> {
  /**
   * Icon for expanding the content.
   */
  ExpandIcon?: React.ElementType;
  /**
   * Icon for collapsing the content.
   */
  CollapseIcon?: React.ElementType;
}

export const AccordionIcon = ({
  ExpandIcon = Icon24ChevronDown,
  CollapseIcon = Icon24ChevronUp,
  className,
  ...restProps
}: AccordionIconProps) => {
  const { expanded } = React.useContext(AccordionContext);

  const Icon = expanded ? CollapseIcon : ExpandIcon;

  return <Icon className={classNames(className, 'spacesIcon', styles.icon)} {...restProps} />;
};
