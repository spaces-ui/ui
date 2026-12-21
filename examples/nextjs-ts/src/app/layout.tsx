import type { Metadata, Viewport } from 'next';
import { headers } from 'next/headers';
import { detectIOS } from '@spaces-ui/utils';
import '@spaces-ui/ui/dist/cssm/styles/themes.css';
import { Layout } from '@/client/Layout';

export const metadata: Metadata = {
  title: 'NextJS + Spaces UI + TS',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
};

/**
 * An introductory example of detecting the platform and text direction. The decision is yours, of course.
 *
 * @see https://spaces-ui.github.io/ui/overview/ssr
 */
export default async function RootLayout({ children }: React.PropsWithChildren) {
  const headersList = await headers();

  // Detect the platform
  const userAgent = headersList.get('user-agent') || '';
  const platform = detectIOS(userAgent).isIOS ? 'ios' : 'android';

  // Detect the text direction
  const acceptLanguage = headersList.get('accept-language') || 'en-US';
  const lang = acceptLanguage.split('-')[0];
  const direction = ['ar', 'he', 'fa', 'ur'].includes(lang) ? 'rtl' : 'ltr';

  return (
    <html lang={lang} dir={direction} className="spaces">
      <body className="spaces__root">
        <Layout platform={platform} direction={direction}>
          {children}
        </Layout>
      </body>
    </html>
  );
}
