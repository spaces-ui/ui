/**
 * By design, `ActionSheet` closes when an `ActionSheetItem` is clicked.
 * The `selectable` mode is implemented with a native input type=radio,
 * and arrow navigation fires a `click` event, which closes `ActionSheet`.
 * So a real click has to be told apart.
 * @see https://github.com/facebook/react/issues/7407
 * @see https://github.com/spaces-ui/ui/issues/6954
 */
export const isRealClickEvent = (event: React.MouseEvent) => {
  return event.type === 'click' && event.clientX !== 0 && event.clientY !== 0;
};
