"use client";

import { ChevronDown, ShoppingBag } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import styles from "./ShopFavourites.module.css";

export function FavouritesDisclosure({ title, children }: { title: string; children: ReactNode }) {
  const [expanded, setExpanded] = useState(false);
  const panelId = useId();

  return (
    <div className={styles.disclosure} data-expanded={expanded}>
      <button
        type="button"
        className={`link-card ${styles.toggle}`}
        data-featured
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={() => setExpanded((open) => !open)}
      >
        <span className="link-icon"><ShoppingBag size={20} strokeWidth={1.75} aria-hidden="true" /></span>
        <span className="link-copy link-title">{title}</span>
        <ChevronDown className={styles.chevron} size={17} aria-hidden="true" />
      </button>
      <div className={styles.panel} id={panelId} inert={!expanded}>
        <div className={styles.clip}>{children}</div>
      </div>
    </div>
  );
}
