import { DONATE_URL } from './constants';
import styles from './SupportBanner.module.css';

export function SupportBanner() {
  return (
    <a className={styles.root} href={DONATE_URL} target="_blank" rel="noopener noreferrer">
      <span className={styles.flag} aria-hidden />
      <span className={styles.text}>
        <span className={styles.title}>Підтримайте захисників України</span>
        <span className={styles.description}>Благодійний фонд «Повернись живим»</span>
      </span>
      <span className={styles.action}>Задонатити</span>
    </a>
  );
}
