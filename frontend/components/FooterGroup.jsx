'use client';

import { useId, useState } from 'react';
import styles from './SiteFooter.module.css';

export default function FooterGroup({ title, children }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className={styles.group}>
      <h2>
        <span>{title}</span>
        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          {title}
          <svg className="i" aria-hidden="true"><use href="#i-chev" /></svg>
        </button>
      </h2>
      <ul id={id} data-open={open}>{children}</ul>
    </div>
  );
}
