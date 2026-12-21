import { ActionSheetItem, type ActionSheetItemProps } from '../../../src';
import { ActionSheetDropdownSheet } from '../../../src/components/ActionSheet/ActionSheetDropdownSheet';

const items: ActionSheetItemProps[] = [
  { children: 'Save to bookmarks' },
  { children: 'Pin post' },
  { children: 'Turn off comments' },
  { children: 'Pin post' },
  { mode: 'destructive', children: 'Delete post' },
];

export const ActionSheetPreview = () => {
  return (
    <ActionSheetDropdownSheet closing={false} toggleRef={{ current: null }} disabled={true}>
      {items.map(({ children, ...rest }, index) => (
        <ActionSheetItem key={index} {...rest}>
          {children}
        </ActionSheetItem>
      ))}
    </ActionSheetDropdownSheet>
  );
};
