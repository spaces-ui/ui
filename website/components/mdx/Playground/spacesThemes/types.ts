import type { ColorSchemeType, PlatformType } from '@spaces-ui/ui';

export interface ColorSchemeOptionProps {
  value: 'light' | 'dark';
  title: string;
  url: string;
  disabled: boolean;
}

export interface ThemeDefinitionProps {
  themeName: string;
  colorScheme: ColorSchemeType;
  colorSchemeOptions: [ColorSchemeOptionProps, ColorSchemeOptionProps];
}

export interface ThemeValues {
  colorSchemeOptions: [ColorSchemeOptionProps, ColorSchemeOptionProps];
  baseForPlatform: PlatformType | null;
}
