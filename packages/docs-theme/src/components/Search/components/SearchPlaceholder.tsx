import { Placeholder } from '@spaces-ui/ui';

interface SearchPlaceholderProps {
  children: React.ReactNode;
}

export function SearchPlaceholder({ children }: SearchPlaceholderProps) {
  return <Placeholder>{children}</Placeholder>;
}
