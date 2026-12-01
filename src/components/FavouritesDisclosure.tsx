"use client";

import { ChefHat, ChevronDown, ShoppingBag } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import styles from "./ShopFavourites.module.css";

export function FavouritesDisclosure({ title, children, icon = "shopping" }: { title: string; children: ReactNode; icon?: "shopping" | "kitchen" }) {
  const [expanded, setExpanded] = useState(false);
  const panelId = useId();
  const Icon = icon === "kitchen" ? ChefHat : ShoppingBag;

  return (
    <div className={styles.disclosure} data-expanded={expanded}>
      <button
        type="button"
        className={`link-card ${styles.toggle}`}
        data-featured={icon === "shopping" || undefined}
        aria-expanded={expanded}
        aria-controls={panelId}
        onClick={() => setExpanded((open) => !open)}
      >
        <span className="link-icon"><Icon size={20} strokeWidth={1.75} aria-hidden="true" /></span>
        <span className="link-copy link-title">{title}</span>
        <ChevronDown className={styles.chevron} size={17} aria-hidden="true" />
      </button>
      <div className={styles.panel} id={panelId} inert={!expanded}>
        <div className={styles.clip}>{children}</div>
      </div>
    </div>
  );
}
