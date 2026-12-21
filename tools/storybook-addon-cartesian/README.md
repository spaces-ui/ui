# storybook-addon-cartesian

The plugin generates a Cartesian product from some component props (boolean, array, etc.).
To use the plugin, add it to the Storybook addons list in `.storybook/main.js`, and also add
the `withCartesian` decorator to the story where you want to generate several states.

**Example:**

```tsx
import * as React from 'react';
import { Story, Meta } from '@storybook/react';
import { withCartesian } from '@project-tools/storybook-addon-cartesian';
import { Component, ComponentProps } from './Component.path';

export default {
  title: 'Blocks/Placeholder',
  component: Component,
  decorators: [withCartesian],
} as Meta<Component>;

const Template: Story<ComponentProps> = (args) => <Component {...args} />;

export const Playground = Template.bind({});
Playground.args = {};
```
