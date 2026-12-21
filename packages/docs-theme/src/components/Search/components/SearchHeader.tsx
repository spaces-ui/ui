import { ModalPageHeader, Search } from '@spaces-ui/ui';

interface SearchHeaderProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function SearchHeader({ value, onChange }: SearchHeaderProps) {
  return (
    <ModalPageHeader>
      <Search value={value} onChange={onChange} placeholder="Start searching..." noPadding />
    </ModalPageHeader>
  );
}
