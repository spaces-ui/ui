import { Div, FormStatus } from '@spaces-ui/ui';

interface SearchErrorProps {
  message: string;
}

export function SearchError({ message }: SearchErrorProps) {
  return (
    <Div>
      <FormStatus title="Щось пішло не так" mode="error">
        {message}
      </FormStatus>
    </Div>
  );
}
