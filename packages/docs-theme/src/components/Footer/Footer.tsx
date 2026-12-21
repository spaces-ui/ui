import { Flex } from '@spaces-ui/ui';
import styles from './Footer.module.css';

export function Footer({ children }: React.PropsWithChildren) {
  return (
    <Flex Component="footer" align="center" gap="m" className={styles.root}>
      {children}
    </Flex>
  );
}
