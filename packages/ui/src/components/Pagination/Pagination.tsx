'use client';

import * as React from 'react';
import { Icon24ChevronCompactLeft, Icon24ChevronCompactRight } from '@spaces-ui/icons';
import { useAdaptivity } from '../../hooks/useAdaptivity';
import { useConfigDirection } from '../../hooks/useConfigDirection';
import { type PaginationPageType, usePagination } from '../../hooks/usePagination';
import type { HasComponent, HTMLAttributesWithRootRef } from '../../types';
import { RootComponent } from '../RootComponent/RootComponent';
import { VisuallyHidden } from '../VisuallyHidden/VisuallyHidden';
import {
  type CustomPaginationNavigationButton,
  PaginationNavigationButton,
  type PaginationNavigationButtonProps,
} from './PaginationNavigationButton/PaginationNavigationButton';
import {
  type CustomPaginationPageButtonProps,
  PaginationPageButton,
} from './PaginationPage/PaginationPageButton';
import { PaginationPageEllipsis } from './PaginationPage/PaginationPageEllipsis';
import styles from './Pagination.module.css';

export interface PaginationProps extends Omit<HTMLAttributesWithRootRef<HTMLElement>, 'onChange'> {
  /**
   * Current page.
   */
  currentPage?: number | undefined;
  /**
   * Number of always visible pages on each side of the current page.
   */
  siblingCount?: number | undefined;
  /**
   * Number of always visible pages at the start and at the end.
   */
  boundaryCount?: number | undefined;
  /**
   * Total number of pages.
   */
  totalPages?: number | undefined;
  /**
   * Disables interaction with the component.
   */
  disabled?: boolean | undefined;
  /**
   * Decorative text of the back navigation button.
   *
   * > Note: screen readers use `prevButtonLabel`.
   */
  prevButtonCaption?: string | undefined;
  /**
   * Decorative text of the forward navigation button.
   *
   * > Note: screen readers use `nextButtonLabel`.
   */
  nextButtonCaption?: string | undefined;
  /**
   * Sets the style of the navigation buttons.
   *
   * - `icon` – show only the icon;
   * - `caption` – show only the caption;
   * - `both` – show both the icon and the caption.
   */
  navigationButtonsStyle?: PaginationNavigationButtonProps['style'] | undefined;
  /**
   * [a11y] Label of the navigation block.
   */
  navigationLabel?: string | undefined;
  /**
   * Element type used to render the navigation block.
   */
  navigationLabelComponent?: HasComponent['Component'] | undefined;
  /**
   * [a11y] Label of the back navigation button.
   */
  prevButtonLabel?: string | undefined;
  /**
   * [a11y] Label of the forward navigation button.
   */
  nextButtonLabel?: string | undefined;
  /**
   * [a11y] Function to override and/or localize the page button label.
   *
   * > Note: avoid it if possible,
   * since the component already puts the page number in the markup,
   * which is enough for screen reader users.
   * Extra information is likely to be redundant,
   * since it would be read for every button while moving through the list.
   */
  getPageLabel?: ((isCurrent: boolean) => string) | undefined;
  /**
   * Selected page change handler.
   */
  onChange?: ((page: number, event: React.MouseEvent<HTMLElement>) => void) | undefined;
  /**
   * Function for custom rendering of page buttons.
   *
   * > Note: `CustomPaginationPageButtonProps` inherits the [Tappable](https://spaces-ui.github.io/ui/components/tappable) API.
   */
  renderPageButton?: ((props: CustomPaginationPageButtonProps) => React.ReactNode) | undefined;
  /**
   Function for custom rendering of the `prev` and `next` navigation buttons.
   *
   * > Note: `CustomPaginationNavigationButton` inherits the [Button](https://spaces-ui.github.io/ui/components/button) API.
   */
  renderNavigationButton?:
    | ((props: CustomPaginationNavigationButton) => React.ReactNode)
    | undefined;
  /**
   * Sets the `data-testid` attribute of the page buttons.
   */
  pageButtonTestId?: ((day: PaginationPageType | undefined, active: boolean) => string) | undefined;
  /**
   * Sets the `data-testid` attribute of the `prev` button.
   */
  prevButtonTestId?: string | undefined;
  /**
   * Sets the `data-testid` attribute of the `next` button.
   */
  nextButtonTestId?: string | undefined;
}

/**
 * @see https://spaces-ui.github.io/ui/components/pagination
 */
export const Pagination = ({
  currentPage = 1,
  siblingCount = 1,
  boundaryCount = 1,
  totalPages = 1,
  disabled,
  prevButtonCaption = 'Back',
  nextButtonCaption = 'Forward',
  navigationButtonsStyle = 'icon',
  getPageLabel,
  navigationLabel = 'Pages',
  navigationLabelComponent = 'h2',
  prevButtonLabel = 'Go to the previous page',
  nextButtonLabel = 'Go to the next page',
  onChange,
  renderPageButton,
  pageButtonTestId,
  prevButtonTestId,
  nextButtonTestId,
  renderNavigationButton,
  ...resetProps
}: PaginationProps): React.ReactNode => {
  const direction = useConfigDirection();
  const isRtl = direction === 'rtl';
  const pages = usePagination({
    currentPage,
    totalPages,
    siblingCount,
    boundaryCount,
  });
  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === totalPages;
  const prevPage = isFirstPage ? undefined : currentPage - 1;
  const nextPage = isLastPage ? undefined : currentPage + 1;

  const handlePrevClick = React.useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      if (onChange && prevPage !== undefined) {
        onChange(prevPage, event);
      }
    },
    [prevPage, onChange],
  );

  const handleClick = React.useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      const page: string = event.currentTarget.dataset.page || '1';
      onChange?.(Number(page), event);
    },
    [onChange],
  );

  const handleNextClick = React.useCallback(
    (event: React.MouseEvent<HTMLElement>) => {
      if (onChange && nextPage !== undefined) {
        onChange(nextPage, event);
      }
    },
    [nextPage, onChange],
  );

  const { density } = useAdaptivity();

  const renderPages = React.useCallback(
    (page: PaginationPageType) => {
      const isCurrent = page === currentPage;
      const dataTestId = pageButtonTestId?.(page, isCurrent);

      switch (page) {
        case 'start-ellipsis':
        case 'end-ellipsis':
          return (
            <li key={page}>
              <PaginationPageEllipsis disabled={disabled} data-testid={dataTestId} />
            </li>
          );
        default: {
          return (
            <li key={page}>
              <PaginationPageButton
                getPageLabel={getPageLabel}
                isCurrent={isCurrent}
                onClick={handleClick}
                disabled={disabled}
                density={density}
                renderPageButton={renderPageButton}
                data-testid={dataTestId}
              >
                {page}
              </PaginationPageButton>
            </li>
          );
        }
      }
    },
    [currentPage, disabled, getPageLabel, handleClick, renderPageButton, density, pageButtonTestId],
  );

  const navigationLabelId = React.useId();

  return (
    <RootComponent
      Component="nav"
      role="navigation"
      aria-labelledby={navigationLabelId}
      {...resetProps}
    >
      <VisuallyHidden id={navigationLabelId} Component={navigationLabelComponent}>
        {navigationLabel}
      </VisuallyHidden>
      <ul className={styles.list}>
        <li className={styles.prevButtonContainer}>
          <PaginationNavigationButton
            type="prev"
            style={navigationButtonsStyle}
            caption={prevButtonCaption}
            Icon={isRtl ? Icon24ChevronCompactRight : Icon24ChevronCompactLeft}
            a11yLabel={prevButtonLabel}
            disabled={isFirstPage || disabled === true}
            onClick={handlePrevClick}
            data-page={prevPage}
            {...(prevButtonTestId !== undefined && { 'data-testid': prevButtonTestId })}
            {...(renderNavigationButton !== undefined && { renderNavigationButton })}
          />
        </li>
        {pages.map(renderPages)}
        <li className={styles.nextButtonContainer}>
          <PaginationNavigationButton
            type="next"
            style={navigationButtonsStyle}
            caption={nextButtonCaption}
            Icon={isRtl ? Icon24ChevronCompactLeft : Icon24ChevronCompactRight}
            a11yLabel={nextButtonLabel}
            disabled={isLastPage || disabled === true}
            onClick={handleNextClick}
            data-page={nextPage}
            {...(nextButtonTestId !== undefined && { 'data-testid': nextButtonTestId })}
            {...(renderNavigationButton !== undefined && { renderNavigationButton })}
          />
        </li>
      </ul>
    </RootComponent>
  );
};
