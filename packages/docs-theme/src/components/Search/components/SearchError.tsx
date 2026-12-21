import { Div, FormStatus } from '@spaces-ui/ui';

interface SearchErrorProps {
  message: string;
}

export function SearchError({ message }: SearchErrorProps) {
  return (
    <Div>
      <FormStatus title="Something went wrong" mode="error">
        {message}
      </FormStatus>
    </Div>
  );
}
