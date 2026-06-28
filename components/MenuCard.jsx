'use client';

/**
 * MenuCard.jsx
 * Individual menu item card with image, badges, spicy level, and price.
 * Includes a toast notification when "Pesan" is clicked.
 */

import Image from 'next/image';
import { ShoppingBag } from 'lucide-react';
import { formatPrice, spicyLabels } from '@/lib/menuData';
import styles from './MenuCard.module.css';

export default function MenuCard({ item, onOrder }) {
  const { name, description, price, image, badges, spicyLevel } = item;

  return (
    <article className={`card ${styles.menuCard}`} aria-label={`Menu: ${name}`}>
      {/* ── Image ─────────────────────────────────── */}
      <div className={styles.imageWrapper}>
        <Image
          src={image}
          alt={name}
          fill
          className={styles.image}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          quality={75}
        />
        {/* Overlay gradient */}
        <div className={styles.imageOverlay} />

        {/* Badges */}
        {badges.length > 0 && (
          <div className={styles.badges} aria-label="Label menu">
            {badges.map((badge) => (
              <span key={badge} className={`badge badge-${badge}`}>
                {badge === 'popular' && '⭐ Populer'}
                {badge === 'spicy'   && '🌶️ Pedas'}
                {badge === 'new'     && '✨ Baru'}
              </span>
            ))}
          </div>
        )}

        {/* Spicy level indicator */}
        {spicyLevel > 0 && (
          <div className={styles.spicyIndicator} aria-label={`Tingkat kepedasan: ${spicyLabels[spicyLevel]}`}>
            {spicyLabels[spicyLevel]}
          </div>
        )}
      </div>

      {/* ── Body ──────────────────────────────────── */}
      <div className={styles.body}>
        <h3 className={styles.name}>{name}</h3>
        <p className={styles.desc}>{description}</p>

        {/* ── Footer: Price + CTA ─────────────────── */}
        <div className={styles.footer}>
          <span className={styles.price}>{formatPrice(price)}</span>
          <button
            id={`order-btn-${item.id}`}
            className={`btn btn-primary ${styles.orderBtn}`}
            onClick={() => onOrder(item)}
            aria-label={`Pesan ${name} seharga ${formatPrice(price)}`}
          >
            <ShoppingBag size={15} />
            Pesan
          </button>
        </div>
      </div>
    </article>
  );
}
