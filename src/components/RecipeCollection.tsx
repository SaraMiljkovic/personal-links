import Image from "next/image";
import recipes from "@/src/config/recipes.json";
import { FavouritesDisclosure } from "./FavouritesDisclosure";
import products from "./ShopFavourites.module.css";
import styles from "./RecipeCollection.module.css";

export function RecipeCollection() {
  return (
    <FavouritesDisclosure title="Από την κουζίνα μου" icon="kitchen">
      <ul className={products.grid}>
        {recipes.map(({ id, title, alt, tag, note, video, variants }) => (
          <li key={id} className={products.card}>
            <div className={`${products.photo} ${styles.photo}`}>
              <Image src={`/recipes/${id}.jpg`} alt={alt} fill unoptimized loading="lazy" />
            </div>
            <div className={`${products.details} ${styles.details}`}>
              <h3>{title}</h3>
              <p className={products.variant}>{tag}</p>
              {video && (
                <a className={styles.action} href={video} target="_blank" rel="noopener noreferrer">
                  TikTok βίντεο
                </a>
              )}
              <details className={styles.recipe}>
                <summary className={styles.action} aria-label={`Συνταγή για ${title}`}>Συνταγή</summary>
                <p className={products.variant}>{note}</p>
                {variants.map(({ title: variant, ingredients, steps, macroNote, macros }) => (
                  <section key={variant ?? id} className={styles.variant}>
                    {variant && <h4>{variant}</h4>}
                    <p className={styles.label}>Υλικά</p>
                    <ul>{ingredients.map((item) => <li key={item}>{item}</li>)}</ul>
                    <p className={styles.label}>Εκτέλεση</p>
                    <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>
                    <p className={styles.label}>Macros</p>
                    <p>{macroNote}</p>
                    <dl>
                      {macros.map(({ label, value }) => (
                        <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                      ))}
                    </dl>
                  </section>
                ))}
                <a className={styles.action} href={`/recipes/${id}.pdf`} download={`${title}.pdf`}>
                  Συνταγή και λίστα αγορών σε PDF
                </a>
              </details>
            </div>
          </li>
        ))}
      </ul>
    </FavouritesDisclosure>
  );
}
