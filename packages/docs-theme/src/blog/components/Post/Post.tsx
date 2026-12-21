import type * as React from 'react';
import { Card, Link, Text } from '@spaces-ui/ui';
import { NextLink } from '../../../components/NextLink';
import { PostHeading } from './PostHeading';
import { PostMeta, type PostMetaProps } from './PostMeta';
import styles from './Post.module.css';

interface PostProps extends PostMetaProps {
  title: React.ReactNode;
  description?: React.ReactNode | undefined;
  route?: string | undefined;
  image?: string | undefined;
}

export function Post({ title, description, tags, publishDate, route, image }: PostProps) {
  return (
    <Card className={styles.root} mode="outline-tint" Component="article">
      <img
        src={`${process.env.NEXT_PUBLIC_SPACES_UI_DOCS_BASE_PATH || ''}${image}`}
        alt={`Logo for the ${title} card`}
        width="100%"
      />
      <div className={styles.content}>
        <PostHeading>
          <Link href={route} Component={NextLink}>
            {title}
          </Link>
        </PostHeading>
        {description && (
          <Text className={styles.description}>
            {description}{' '}
            <Link href={route} Component={NextLink}>
              Read more...
            </Link>
          </Text>
        )}
        <PostMeta className={styles.meta} publishDate={publishDate} tags={tags} />
      </div>
    </Card>
  );
}
