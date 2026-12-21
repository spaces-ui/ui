import * as React from 'react';
import { Icon24ChevronDown } from '@spaces-ui/icons';
import {
  AccordionContext,
  classNames,
  Headline,
  Accordion as SpacesUIAccordion,
  type AccordionProps as SpacesUIAccordionProps,
  Tappable,
  type TappableProps,
} from '@spaces-ui/ui';
import styles from './Accordion.module.css';

export interface AccordionProps extends Omit<TappableProps, 'onChange' | 'title'> {
  expanded: SpacesUIAccordionProps['expanded'];
  onClick: React.MouseEventHandler<HTMLElement>;
  children?: React.ReactNode | undefined;
  className?: string | undefined;
  title: React.ReactNode;
}

type AccordionSummaryProps = Pick<AccordionProps, 'title' | 'className' | 'onClick'>;

function AccordionSummary({ title, className, onClick, ...restProps }: AccordionSummaryProps) {
  const { expanded, labelId, contentId } = React.useContext(AccordionContext);

  return (
    <Tappable
      className={className}
      id={labelId}
      aria-expanded={expanded}
      aria-controls={contentId}
      activeMode="opacity"
      borderRadiusMode="inherit"
      onClick={onClick}
      {...restProps}
    >
      <Icon24ChevronDown className={classNames(styles.icon, expanded && styles.iconActive)} />
      <Headline level="1">{title}</Headline>
    </Tappable>
  );
}

export function Accordion({ expanded = false, children, onClick, ...restProps }: AccordionProps) {
  return (
    <SpacesUIAccordion expanded={expanded}>
      <AccordionSummary {...restProps} onClick={onClick} />
      <SpacesUIAccordion.Content aria-hidden={false}>{children}</SpacesUIAccordion.Content>
    </SpacesUIAccordion>
  );
}
