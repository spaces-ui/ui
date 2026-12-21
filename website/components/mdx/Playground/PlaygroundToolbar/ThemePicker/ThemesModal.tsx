import * as React from 'react';
import { Callout, Code } from '@spaces-ui/docs-theme';
import { Icon20MoonOutline, Icon20SunOutline, Icon28ErrorCircleOutline } from '@spaces-ui/icons';
import {
  Div,
  Flex,
  FormStatus,
  Link,
  ModalPage,
  ModalPageHeader,
  PanelSpinner,
  SimpleCell,
  Snackbar,
  VisuallyHidden,
} from '@spaces-ui/ui';
import { PlaygroundStoreContext } from '@/providers/playgroundStoreProvider';
import { loadTheme } from '../../spacesThemes/helpers';
import type { ThemeDefinitionProps } from '../../spacesThemes/types';
import { useLoadThemeNames } from '../../spacesThemes/useLoadThemeNames';

interface ThemesModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
}

export function ThemesModal({ open, setOpen }: ThemesModalProps) {
  return (
    <ModalPage
      open={open}
      id="themes-modal"
      header={<ModalPageHeader>Теми</ModalPageHeader>}
      onClose={() => setOpen(false)}
      height="640px"
    >
      <ThemesModalInner setOpen={setOpen} />
    </ModalPage>
  );
}

function ThemesModalInner({ setOpen }: Pick<ThemesModalProps, 'setOpen'>) {
  const store = React.useContext(PlaygroundStoreContext);
  const { themeNames, isLoading, error } = useLoadThemeNames();
  const [snackbar, setSnackbar] = React.useState<React.ReactElement | null>(null);

  const handleThemeSelect = async (
    themeName: ThemeDefinitionProps['themeName'],
    colorSchemeOptions: ThemeDefinitionProps['colorSchemeOptions'],
  ) => {
    setOpen(false);
    if (store) {
      const { updateThemeData, updatePlaygroundLoading, colorScheme, updateColorScheme } =
        store.getState();

      updatePlaygroundLoading(true);
      try {
        await loadTheme(themeName, colorSchemeOptions);

        const currentColorSchemeDisabled = colorSchemeOptions.find(
          ({ value, disabled }) => value === colorScheme && disabled,
        );

        if (currentColorSchemeDisabled) {
          const foundEnabledAppearance = colorSchemeOptions.find(({ disabled }) => !disabled);

          if (foundEnabledAppearance) {
            updateColorScheme(foundEnabledAppearance.value);
          }
        }

        updateThemeData(themeName, colorSchemeOptions);
      } catch (error) {
        // eslint-disable-next-line no-console
        console.warn(error);
        setSnackbar(
          <Snackbar
            onClosed={() => setSnackbar(null)}
            before={<Icon28ErrorCircleOutline fill="var(--spaces--color_icon_negative)" />}
          >
            {`Не вдалося завантажити токени для теми ${themeName}`}
          </Snackbar>,
        );
      } finally {
        updatePlaygroundLoading(false);
      }
    }
  };

  return (
    <>
      {snackbar}
      <Div>
        Нижче наведено всі теми з{' '}
        <Link href="https://github.com/spaces-ui/tokens" target="_blank" rel="noreferrer">
          @spaces-ui/tokens&nbsp;↗
        </Link>
        . Виберіть будь-яку з них, щоб побачити, як відображатиметься компонент.
        <Callout>
          <span>
            Дізнатися, як підключити тему у своєму застосунку, можна на сторінці{' '}
            <Link href="/overview/themes" onClick={() => setOpen(false)}>
              Кастомізація
            </Link>
            .
          </span>
        </Callout>
      </Div>
      {error && (
        <Div>
          <FormStatus mode="error">Сталася помилка</FormStatus>
        </Div>
      )}
      {isLoading && <PanelSpinner visibilityDelay={500} />}
      {themeNames.map(([themeName, { colorSchemeOptions, baseForPlatform }]) => (
        <SimpleCell
          key={themeName}
          badgeAfterTitle={
            <Flex Component="span" gap="s" role="list">
              <VisuallyHidden>Підтримує теми</VisuallyHidden>
              {colorSchemeOptions.map(({ value, disabled }) => {
                const Icon = value === 'dark' ? Icon20MoonOutline : Icon20SunOutline;
                if (disabled) {
                  return null;
                }
                return (
                  <span key={value} role="listitem">
                    <VisuallyHidden>{value === 'dark' ? 'світлу' : 'темну'}</VisuallyHidden>
                    <Icon display="inline" />
                  </span>
                );
              })}
            </Flex>
          }
          subtitle={
            baseForPlatform ? (
              <span>
                Використовується типово для <Code>{`platform="${baseForPlatform}"`}</Code>
              </span>
            ) : undefined
          }
          onClick={() => {
            void handleThemeSelect(themeName, colorSchemeOptions);
          }}
        >
          {themeName}
        </SimpleCell>
      ))}
    </>
  );
}
