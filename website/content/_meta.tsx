import type { MetaRecord } from 'nextra';

const meta: MetaRecord = {
  index: {
    type: 'doc',
    display: 'hidden',
    theme: {
      breadcrumb: false,
      toc: false,
      sidebar: false,
      pagination: false,
      copyPage: false,
    },
  },
  overview: {
    type: 'doc',
    title: 'Початок роботи',
  },
  components: {
    type: 'doc',
    title: 'Компоненти',
  },
  icons: {
    type: 'doc',
    display: 'hidden',
    title: 'Іконки',
    theme: {
      breadcrumb: false,
      toc: false,
      sidebar: false,
      pagination: false,
      layout: 'full',
      copyPage: false,
    },
  },
  iconsCatalog: {
    type: 'page',
    title: 'Іконки',
    href: 'https://spaces-ui.github.io/icons/',
  },
  tokens: {
    type: 'page',
    title: 'Токени',
    href: 'https://spaces-ui.github.io/tokens/',
  },
};

export default meta;
