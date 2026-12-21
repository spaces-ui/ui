import { Icon24LightbulbOutline } from '@spaces-ui/icons';
import {
  AppRoot,
  Caption,
  ColorSchemeProvider,
  FixedLayout,
  Flex,
  Headline,
  Link,
  Title,
} from '@spaces-ui/ui';
import { useColorSchemeSwitcher } from './useColorSchemeSwitcher.tsx';
import styles from './App.module.css';

function Copyright() {
  return (
    <Caption>
      {'Copyright © '}
      <Link color="inherit" href="https://spaces-ui.github.io/ui/">
        Your website
      </Link>{' '}
      {new Date().getFullYear()}.
    </Caption>
  );
}

function ProTip() {
  return (
    <Headline inline>
      <Icon24LightbulbOutline className={styles.tipIcon} />
      {'Tip: see other '}
      <Link href="https://github.com/spaces-ui/ui/tree/master/examples">templates</Link>
      {' in the Spaces UI docs.'}
    </Headline>
  );
}

export default function App() {
  const [colorScheme, colorSchemeSwitcher] = useColorSchemeSwitcher();

  return (
    <ColorSchemeProvider value={colorScheme}>
      <AppRoot disableSettingSpacesUIClassesInRuntime>
        <Flex direction="column" justify="center" className={styles.layout}>
          <FixedLayout vertical="top">
            <Flex justify="end" className={styles.header}>
              {colorSchemeSwitcher}
            </Flex>
          </FixedLayout>
          <Flex direction="column" justify="center" align="center" gap={16}>
            <Title level="1" Component="h1">
              Spaces UI Vite.js example in TypeScript
            </Title>
            <ProTip />
            <Copyright />
          </Flex>
        </Flex>
      </AppRoot>
    </ColorSchemeProvider>
  );
}
