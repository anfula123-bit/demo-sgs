'use client';

/**
 * MenuSection.jsx
 * Complete menu section with category filters, search, and animated menu cards.
 */

import { useState, useMemo, useCallback } from 'react';
import { Search, UtensilsCrossed } from 'lucide-react';
import { menuItems, menuCategories } from '@/lib/menuData';
import MenuCard from './MenuCard';
import ScrollReveal from './ScrollReveal';
import { useToast } from './Toast';
import styles from './MenuSection.module.css';

export default function MenuSection() {
  const addToast = useToast();
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  /* ── Filter + Search logic ───────────────────────────────── */
  const filteredItems = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return menuItems.filter((item) => {
      const matchCat  = activeCategory === 'all' || item.category === activeCategory;
      const matchSearch = !q
        || item.name.toLowerCase().includes(q)
        || item.description.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  /* ── Order handler ───────────────────────────────────────── */
  const handleOrder = useCallback((item) => {
    addToast({
      type: 'success',
      title: 'Berhasil Dipesan! 🌶️',
      message: `${item.name} sudah masuk ke daftar pesanan kamu.`,
      duration: 3500,
    });
  }, [addToast]);

  return (
    <section id="menu" className={`section ${styles.menuSection}`}>
      <div className="container">
        {/* ── Section Header ───────────────────────── */}
        <ScrollReveal>
          <div className="section-header">
            <p className="section-label">Menu Kami</p>
            <h2 className="section-title">
              Pilihan <span className="text-gradient">Seblak Lezat</span>
            </h2>
            <div className="divider" />
            <p className="section-desc">
              Semua menu dibuat segar sesuai pesanan. Pilih level pedas dan topping favoritmu!
            </p>
          </div>
        </ScrollReveal>

        {/* ── Filter + Search Bar ──────────────────── */}
        <ScrollReveal delay={0.1}>
          <div className={styles.controls}>
            {/* Category Pills */}
            <div className={styles.categoryPills} role="tablist" aria-label="Filter kategori menu">
              {menuCategories.map((cat) => (
                <button
                  key={cat.id}
                  id={`cat-${cat.id}`}
                  role="tab"
                  aria-selected={activeCategory === cat.id}
                  className={`${styles.pill} ${activeCategory === cat.id ? styles.activePill : ''}`}
                  onClick={() => setActiveCategory(cat.id)}
                >
                  <span className={styles.pillIcon}>{cat.icon}</span>
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className={styles.searchWrapper}>
              <Search size={16} className={styles.searchIcon} aria-hidden="true" />
              <input
                id="menu-search"
                type="search"
                placeholder="Cari menu..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={styles.searchInput}
                aria-label="Cari menu"
              />
            </div>
          </div>
        </ScrollReveal>

        {/* ── Menu Grid ───────────────────────────── */}
        {filteredItems.length > 0 ? (
          <div className={styles.menuGrid} role="list" aria-label="Daftar menu">
            {filteredItems.map((item, i) => (
              <ScrollReveal key={item.id} direction="up" delay={Math.min(i * 0.07, 0.42)}>
                <div role="listitem" className={styles.cardWrapper}>
                  <MenuCard item={item} onOrder={handleOrder} />
                </div>
              </ScrollReveal>
            ))}
          </div>
        ) : (
          /* Empty state */
          <div className={styles.emptyState} aria-live="polite">
            <UtensilsCrossed size={48} className={styles.emptyIcon} />
            <h3 className={styles.emptyTitle}>Menu tidak ditemukan</h3>
            <p className={styles.emptyDesc}>
              Coba cari dengan kata kunci lain atau pilih kategori yang berbeda.
            </p>
            <button
              className="btn btn-outline"
              onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
            >
              Reset Filter
            </button>
          </div>
        )}

        {/* ── Result count ─────────────────────────── */}
        {filteredItems.length > 0 && (
          <p className={styles.resultCount} aria-live="polite">
            Menampilkan <strong>{filteredItems.length}</strong> menu
          </p>
        )}
      </div>
    </section>
  );
}
