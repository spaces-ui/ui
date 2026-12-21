import { Icon24LightbulbOutline } from '@spaces-ui/icons';
import { Headline, Link } from '@spaces-ui/ui';
import styles from './ProTip.module.css';

export default function ProTip() {
  return (
    <Headline className={styles.proTip}>
      <Icon24LightbulbOutline className={styles.proTipIcon} />
      {'Tip: see other '}
      <Link href="https://github.com/spaces-ui/ui/tree/master/examples">templates</Link>
      {' in the Spaces UI docs.'}
    </Headline>
  );
}
