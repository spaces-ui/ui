import { classNames } from '@spaces-ui/utils';
import { getTextFromChildren } from '../../../lib/children';
import type { HasRootRef } from '../../../types';
import { RootComponent, type RootComponentProps } from '../../RootComponent/RootComponent';
import styles from './EllipsisText.module.css';

export interface EllipsisTextProps
  extends Omit<RootComponentProps<HTMLElement>, 'title'>,
    HasRootRef<HTMLElement> {
  /**
   * Custom maximum width.
   *
   * Use it when the container width depends on the content size,
   * in other words, when the width is not limited.
   */
  maxWidth?: number | undefined;
  /**
   * Maximum number of visible lines.
   *
   * > With `maxLines > 1` the line-clamp property is used, which not all browser versions support. Use with care
   * > @see [line-clamp](https://developer.mozilla.org/en-US/docs/Web/CSS/-webkit-line-clamp).
   */
  maxLines?: number | undefined;
  /**
   * Disables the native tooltip with the full text.
   */
  disableNativeTitle?: boolean | undefined;
}

/** The component truncates text content with an ellipsis.
 *
 * @since 6.1.0
 * @see https://spaces-ui.github.io/ui/components/ellipsis-text
 */
const EllipsisText = ({
  Component = 'span',
  className,
  children,
  maxWidth,
  maxLines = 1,
  disableNativeTitle = false,
  ...restProps
}: EllipsisTextProps): React.ReactNode => {
  return (
    <RootComponent
      Component={Component}
      className={classNames(
        styles.host,
        disableNativeTitle && styles.disableNativeTitle,
        className,
      )}
      title={disableNativeTitle ? undefined : getTextFromChildren(children)}
      {...restProps}
    >
      <span
        style={{ maxWidth, WebkitLineClamp: maxLines > 1 ? `${maxLines}` : undefined }}
        className={classNames(styles.content, maxLines > 1 && styles.contentMultiline)}
      >
        {children}
      </span>
    </RootComponent>
  );
};

export { EllipsisText };
