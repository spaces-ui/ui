'use client';

import type * as React from 'react';
import type { Decorator } from '@storybook/react';
import { AdaptivityProvider } from '../components/AdaptivityProvider/AdaptivityProvider';
import { AppRoot } from '../components/AppRoot/AppRoot';
import { ConfigProvider } from '../components/ConfigProvider/ConfigProvider';
import { Panel } from '../components/Panel/Panel';
import { PanelHeader } from '../components/PanelHeader/PanelHeader';
import { SplitCol } from '../components/SplitCol/SplitCol';
import { SplitLayout } from '../components/SplitLayout/SplitLayout';
import { View } from '../components/View/View';
import { usePlatform } from '../hooks/usePlatform';

const CenteredStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  flexDirection: 'column',
};

export const withSpacesUIWrapper: Decorator = (Component, context) => {
  const {
    platform,
    colorScheme: colorSchemeGlobal,
    hasPointer = false,
    hasCustomPanelHeaderAfter,
    direction,
    writingMode,
  } = context.globals;

  const { centered, background, colorScheme: colorSchemeParameter } = context.parameters;

  const colorScheme = colorSchemeParameter || colorSchemeGlobal;

  const style: React.CSSProperties = {
    writingMode,
    ...(centered ? CenteredStyle : {}),
    background,
  };

  return (
    <ConfigProvider
      platform={platform}
      colorScheme={colorScheme}
      direction={direction}
      hasCustomPanelHeaderAfter={hasCustomPanelHeaderAfter}
    >
      <AdaptivityProvider hasPointer={hasPointer}>
        <AppRoot style={style} dir={direction}>
          <Component />
        </AppRoot>
      </AdaptivityProvider>
    </ConfigProvider>
  );
};

const SimpleLayout = ({ children }: { children: React.ReactNode }) => {
  const platform = usePlatform();
  const isWeb = platform === 'web';

  return (
    <SplitLayout header={!isWeb && <PanelHeader delimiter="none" />}>
      <SplitCol autoSpaced={!isWeb}>{children}</SplitCol>
    </SplitLayout>
  );
};

export const withSpacesUILayout: Decorator = (Component) => {
  return (
    <SimpleLayout>
      <Component />
    </SimpleLayout>
  );
};

const SimplePanel = ({ children }: { children: React.ReactNode }) => {
  return (
    <View activePanel="single-panel">
      <Panel id="single-panel">{children}</Panel>
    </View>
  );
};

export const withSinglePanel: Decorator = (Component, context) => {
  const { title } = context;
  const panelHeader = title.split('/').pop();
  return (
    <SimplePanel>
      {panelHeader && <PanelHeader>{panelHeader}</PanelHeader>}
      <Component />
    </SimplePanel>
  );
};
