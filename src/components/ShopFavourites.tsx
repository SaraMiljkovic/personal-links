import { ArrowUpRight, ImageIcon } from "lucide-react";
import Image from "next/image";
import type { FavouriteProduct } from "@/src/config/favourites";
import { FavouritesDisclosure } from "./FavouritesDisclosure";
import { isWebUrl } from "./Links";
import { hasLocalPhoto } from "./localPhoto";
import styles from "./ShopFavourites.module.css";

function ProductCard({ product, href }: { product: FavouriteProduct; href: string }) {
  const { name, variant, photoPath } = product;
  const label = variant ? `${name} – ${variant}` : name;

  return (
    <li className={styles.card}>
      <div className={styles.photo}>
        {hasLocalPhoto(photoPath) ? (
          <Image src={photoPath} alt={label} fill unoptimized loading="lazy" />
        ) : (
          <ImageIcon size={28} strokeWidth={1.35} aria-hidden="true" />
        )}
      </div>
      <div className={styles.details}>
        <h3>{name}</h3>
        {variant && <p className={styles.variant}>{variant}</p>}
        <a
          className={styles.shop}
          href={href}
          target="_blank"
          rel="sponsored noopener noreferrer"
          aria-label={`Shop now: ${label}`}
        >
          Shop now <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    </li>
  );
}

export function ShopFavourites({
  products,
  fallbackUrl,
}: { products: FavouriteProduct[]; fallbackUrl: string }) {
  return (
    <FavouritesDisclosure title="Shop My Prozis Favorites">
      <div className={styles.panelHeader}>
        <p className={styles.notice}>This section contains affiliate links.</p>
        <a
          className={styles.shop}
          href={fallbackUrl}
          target="_blank"
          rel="sponsored noopener noreferrer"
        >
          Browse Prozis <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
      <ul className={styles.grid}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            href={product.affiliateUrl && isWebUrl(product.affiliateUrl) ? product.affiliateUrl : fallbackUrl}
          />
        ))}
      </ul>
    </FavouritesDisclosure>
  );
}
