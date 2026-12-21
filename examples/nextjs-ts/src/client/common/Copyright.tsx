import { Link, Text } from '@spaces-ui/ui';

export default function Copyright() {
  return (
    <Text>
      {'Copyright © '}
      <Link color="inherit" href="https://spaces-ui.github.io/ui/">
        Your website
      </Link>{' '}
      {new Date().getFullYear()}.
    </Text>
  );
}
