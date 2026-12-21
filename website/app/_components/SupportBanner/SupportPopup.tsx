'use client';

import * as React from 'react';
import { Icon24Dismiss } from '@spaces-ui/icons';
import { IconButton } from '@spaces-ui/ui';
import { DONATE_URL } from './constants';
import styles from './SupportPopup.module.css';

const STORAGE_KEY = 'support-popup-hidden-at';
const REPEAT_AFTER_MS = 30 * 24 * 60 * 60 * 1000;
const SHOW_DELAY_MS = 1500;

function shouldShow() {
  try {
    const hiddenAt = Number(localStorage.getItem(STORAGE_KEY));
    return !hiddenAt || Date.now() - hiddenAt >= REPEAT_AFTER_MS;
  } catch {
    // Без сховища вибір не запам'ятати, тож не показуємо банер щоразу
    return false;
  }
}

export function SupportPopup() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (!shouldShow()) {
      return;
    }
    const timeoutId = setTimeout(() => setOpen(true), SHOW_DELAY_MS);
    return () => clearTimeout(timeoutId);
  }, []);

  if (!open) {
    return null;
  }

  const hide = () => {
    setOpen(false);
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {}
  };

  return (
    <aside className={styles.root} aria-labelledby="support-popup-title">
      <span className={styles.flag} aria-hidden />
      <IconButton className={styles.close} label="Закрити" onClick={hide}>
        <Icon24Dismiss />
      </IconButton>
      <p id="support-popup-title" className={styles.title}>
        Підтримайте захисників України
      </p>
      <p className={styles.description}>
        Фонд «Повернись живим» допомагає українським військовим. Будь-яка сума має значення.
      </p>
      <a
        className={styles.action}
        href={DONATE_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={hide}
      >
        Задонатити
      </a>
    </aside>
  );
}
