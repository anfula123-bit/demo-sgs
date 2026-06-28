'use client';

/**
 * Hero.jsx
 * Full-screen hero section with background image, animated text,
 * CTA buttons, and scroll indicator.
 */

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronDown, Flame, Star, Clock } from 'lucide-react';
import styles from './Hero.module.css';

const STATS = [
  { icon: Star,  value: '4.9',  label: 'Rating Pelanggan' },
  { icon: Flame, value: '7+',   label: 'Pilihan Topping'  },
  { icon: Clock, value: '10J',  label: 'Buka Setiap Hari' },
];

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Trigger entrance animations after mount
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  const scrollToMenu = (e) => {
    e.preventDefault();
    const el = document.getElementById('menu');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const scrollToAbout = (e) => {
    e.preventDefault();
    const el = document.getElementById('about');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className={styles.hero} aria-label="Hero section">
      {/* ── Background Image ───────────────────────── */}
      <div className={styles.bgWrapper}>
        <Image
          src="/seblak-hero.jpg"
          alt="Seblak Gotop Slebew - Seblak pedas autentik"
          fill
          priority
          quality={85}
          className={styles.bgImage}
          sizes="100vw"
        />
        {/* Gradient overlays */}
        <div className={styles.gradientOverlay} />
        <div className={styles.gradientOverlayBottom} />
        {/* Noise texture */}
        <div className="noise-overlay" />
      </div>

      {/* ── Floating Decorative Orbs ───────────────── */}
      <div className={styles.orb1} aria-hidden="true" />
      <div className={styles.orb2} aria-hidden="true" />

      {/* ── Content ───────────────────────────────── */}
      <div className={`container ${styles.content}`}>
        {/* Badge */}
        <div className={`${styles.heroBadge} ${loaded ? styles.visible : ''}`}>
          <Flame size={14} className={styles.badgeFlame} />
          <span>Warung Seblak No. 1 di Hati Anda</span>
        </div>

        {/* Headline */}
        <h1 className={`${styles.heroTitle} ${loaded ? styles.visible : ''} font-display`}>
          Seblak Gotop
          <br />
          <span className="text-gradient">Slebew</span>
          <span className={styles.titleEmoji} aria-hidden="true">🌶️</span>
        </h1>

        {/* Subtitle */}
        <p className={`${styles.heroSub} ${loaded ? styles.visible : ''}`}>
          Nikmati seblak pedas autentik dengan bumbu kencur yang khas,
          topping melimpah, dan cita rasa yang bikin nagih.
          <br />
          <em>Pedasnya nyata, nagihnya pasti!</em>
        </p>

        {/* CTA Buttons */}
        <div className={`${styles.heroCta} ${loaded ? styles.visible : ''}`}>
          <a
            id="hero-order-btn"
            href="#menu"
            className="btn btn-primary"
            onClick={scrollToMenu}
          >
            <Flame size={18} />
            Lihat Menu
          </a>
          <a
            id="hero-about-btn"
            href="#about"
            className="btn btn-outline"
            onClick={scrollToAbout}
          >
            Tentang Kami
          </a>
        </div>

        {/* Stats */}
        <div className={`${styles.statsRow} ${loaded ? styles.visible : ''}`}>
          {STATS.map(({ icon: Icon, value, label }) => (
            <div key={label} className={styles.statItem}>
              <div className={styles.statIcon}>
                <Icon size={16} />
              </div>
              <div>
                <span className={styles.statValue}>{value}</span>
                <span className={styles.statLabel}>{label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Scroll Indicator ──────────────────────── */}
      <button
        id="hero-scroll-btn"
        className={styles.scrollIndicator}
        onClick={scrollToAbout}
        aria-label="Gulir ke bawah"
      >
        <ChevronDown size={22} />
      </button>
    </section>
  );
}
