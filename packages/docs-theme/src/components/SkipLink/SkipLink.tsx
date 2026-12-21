import { Button } from '@spaces-ui/ui';
import styles from './SkipLink.module.css';

export function SkipLink() {
  return (
    <Button
      appearance="overlay"
      elevation="4"
      mode="primary"
      href="#spaces-docs-main"
      className={styles.host}
    >
      Skip to content
    </Button>
  );
}
