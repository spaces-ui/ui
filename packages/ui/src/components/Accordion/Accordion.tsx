'use client';

import * as React from 'react';
import { useCustomEnsuredControl } from '../../hooks/useEnsuredControl';
import { defineComponentDisplayNames } from '../../lib/react/defineComponentDisplayNames';
import type { HasChildren } from '../../types';
import { AccordionContent } from './AccordionContent';
import { AccordionContext, type AccordionContextProps } from './AccordionContext';
import { AccordionIcon } from './AccordionIcon';
import { AccordionSummary } from './AccordionSummary';

function useAccordionId(id: AccordionProps['id']) {
  const generatedId = React.useId();
  const labelId = id ?? `Accordion${generatedId}`;
  const contentId = `AccordionContent${id ?? generatedId}`;

  return { labelId, contentId };
}

export interface AccordionProps extends HasChildren {
  /**
   * Used to generate ids for the summary and content (a11y).
   */
  id?: string | undefined;
  /**
   * Controls expanding and collapsing the content.
   */
  expanded?: boolean | undefined;
  /**
   * Default value.
   */
  defaultExpanded?: boolean | undefined;
  /**
   * Returns the new value when the content expands/collapses.
   */
  onChange?: ((newValue: boolean) => void) | undefined;
  /**
   * Disables interaction with the component.
   */
  disabled?: boolean | undefined;
  /**
   * Whether to remove the content from the DOM when collapsed.
   */
  unmountOnCollapsed?: boolean | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/accordion
 */
export const Accordion: React.FC<AccordionProps> & {
  Summary: typeof AccordionSummary;
  Content: typeof AccordionContent;
  Icon: typeof AccordionIcon;
} = ({
  id,
  expanded: expandedProp,
  defaultExpanded = false,
  onChange: onChangeProp,
  children,
  unmountOnCollapsed = false,
  ...restProps
}: AccordionProps) => {
  const { labelId, contentId } = useAccordionId(id);

  const [expanded, onChange] = useCustomEnsuredControl({
    value: expandedProp,
    defaultValue: defaultExpanded,
    onChange: onChangeProp,
    disabled: restProps.disabled,
  });

  const context = React.useMemo<AccordionContextProps>(
    () => ({
      labelId,
      contentId,
      expanded: expanded || false,
      unmountOnCollapsed,
      onChange,
    }),
    [contentId, expanded, labelId, onChange, unmountOnCollapsed],
  );

  return <AccordionContext.Provider value={context}>{children}</AccordionContext.Provider>;
};

Accordion.Summary = AccordionSummary;
Accordion.Content = AccordionContent;
Accordion.Icon = AccordionIcon;

if (process.env.NODE_ENV !== 'production') {
  defineComponentDisplayNames(Accordion.Summary, 'Accordion.Summary');
  defineComponentDisplayNames(Accordion.Content, 'Accordion.Content');
  defineComponentDisplayNames(Accordion.Icon, 'Accordion.Icon');
}
