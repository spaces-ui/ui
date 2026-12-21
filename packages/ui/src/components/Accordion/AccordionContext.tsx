import { useContext } from 'react';
import * as React from 'react';
import { noop } from '@spaces-ui/utils';

export interface AccordionContextProps {
  /**
   * [a11y] Id for `Accordion.Summary`.
   */
  labelId: string;
  /**
   * [a11y] Id for the `Accordion.Content` prop.
   */
  contentId: string;
  /**
   * Accordion state
   * `true` - the accordion is expanded, `false` - collapsed.
   */
  expanded: boolean;
  /**
   * Whether to remove the content from the DOM when collapsed.
   */
  unmountOnCollapsed: boolean;
  /**
   * Accordion state change handler.
   */
  onChange: (e: boolean) => void;
}

export const AccordionContext: React.Context<AccordionContextProps> =
  React.createContext<AccordionContextProps>({
    labelId: '',
    contentId: '',
    expanded: false,
    unmountOnCollapsed: false,
    onChange: noop,
  });

export const useAccordionContext = (): Pick<AccordionContextProps, 'expanded' | 'onChange'> => {
  const { expanded, onChange } = useContext(AccordionContext);
  return React.useMemo(
    () => ({
      expanded,
      onChange,
    }),
    [onChange, expanded],
  );
};
