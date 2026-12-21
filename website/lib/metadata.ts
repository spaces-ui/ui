import type { Metadata } from 'next';

export const SITE_URL = 'https://spaces-ui.github.io/ui';
export const SITE_TITLE = 'Spaces UI – React UI Kit';
export const SITE_DESCRIPTION =
  'Spaces UI — бібліотека адаптивних React-компонентів для мобільних і вебзастосунків.';
export const SITE_IMAGE = '/og-image.png';

type PageMetadata = Metadata & { image?: string };

export function getPageDetails(metadata: PageMetadata, mdxPath: string[] = []) {
  const titleMetadata = metadata.title;
  const title =
    typeof titleMetadata === 'string'
      ? titleMetadata
      : titleMetadata && 'absolute' in titleMetadata
        ? titleMetadata.absolute
        : titleMetadata && 'default' in titleMetadata
          ? titleMetadata.default
          : SITE_TITLE;
  const basePath = process.env.NEXT_PUBLIC_SPACES_UI_DOCS_BASE_PATH || '';
  const url = new URL(`${basePath}/${mdxPath.join('/')}${mdxPath.length ? '/' : ''}`, SITE_URL);
  const image = metadata.image || SITE_IMAGE;
  const imageUrl = new URL(image, SITE_URL);
  if (image.startsWith('/')) {
    imageUrl.pathname = `${basePath}${imageUrl.pathname}`;
  }

  return {
    title,
    description: metadata.description || SITE_DESCRIPTION,
    url: url.toString(),
    image: imageUrl.toString(),
  };
}

export function createPageMetadata(metadata: PageMetadata, mdxPath?: string[]): Metadata {
  const { title, description, url, image } = getPageDetails(metadata, mdxPath);

  return {
    ...metadata,
    description,
    openGraph: {
      type: 'website',
      siteName: 'Spaces UI',
      title,
      description,
      url,
      images: [{ url: image, alt: title }],
      ...metadata.openGraph,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [{ url: image, alt: title }],
      ...metadata.twitter,
    },
  };
}
