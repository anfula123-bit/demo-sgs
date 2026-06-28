'use client';

/**
 * Footer.jsx
 * Site footer with logo, navigation links, social links, and copyright.
 */

import { Flame, Heart, AtSign, MessageCircle, MapPin, ChevronUp } from 'lucide-react';
import styles from './Footer.module.css';

const FOOTER_LINKS = {
  'Navigasi': [
    { label: 'Beranda',       href: '#' },
    { label: 'Tentang Kami',  href: '#about' },
    { label: 'Menu',          href: '#menu' },
    { label: 'Lokasi',        href: '#location' },
    { label: 'Kontak',        href: '#contact' },
  ],
  'Menu Favorit': [
    { label: 'Seblak Original', href: '#menu' },
    { label: 'Seblak Ceker',    href: '#menu' },
    { label: 'Seblak Seafood',  href: '#menu' },
    { label: 'Seblak Komplit',  href: '#menu' },
    { label: 'Seblak Mie',      href: '#menu' },
  ],
};

const SOCIAL_LINKS = [
  {
    icon: AtSign,
    label: 'Instagram',
    href: 'https://instagram.com/seblakgotopslebew',
  },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    href: 'https://wa.me/6281234567890',
  },
  {
    icon: MapPin,
    label: 'Google Maps',
    href: 'https://maps.google.com/',
  },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e, href) => {
    if (href === '#') {
      e.preventDefault();
      scrollToTop();
      return;
    }
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer} role="contentinfo">
      {/* ── Decorative top border ──────────────────── */}
      <div className={styles.topBorder} aria-hidden="true" />

      <div className="container">
        <div className={styles.grid}>
          {/* ── Brand column ─────────────────────────── */}
          <div className={styles.brandCol}>
            {/* Logo */}
            <a href="#" className={styles.logo} onClick={(e) => handleNavClick(e, '#')}>
              <span className={styles.logoIcon}>
                <Flame size={20} />
              </span>
              <span className={styles.logoText}>
                Seblak <span className={styles.logoAccent}>Gotop Slebew</span>
              </span>
            </a>

            <p className={styles.brandDesc}>
              Warung seblak pedas autentik khas Sunda. Dibuat segar setiap hari
              dengan bumbu kencur pilihan dan cinta yang tak terbatas.
            </p>

            {/* Social links */}
            <div className={styles.socialLinks} aria-label="Media sosial kami">
              {SOCIAL_LINKS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label={label}
                  title={label}
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>

            {/* Address snippet */}
            <address className={styles.address}>
              <MapPin size={13} className={styles.addressIcon} aria-hidden="true" />
              Jl. Seblak Gotop No. 88, Bandung, Jawa Barat
            </address>
          </div>

          {/* ── Link columns ─────────────────────────── */}
          {Object.entries(FOOTER_LINKS).map(([title, links]) => (
            <nav key={title} className={styles.linkCol} aria-label={title}>
              <h3 className={styles.colTitle}>{title}</h3>
              <ul className={styles.linkList}>
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className={styles.footerLink}
                      onClick={(e) => handleNavClick(e, href)}
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* ── Hours column ─────────────────────────── */}
          <div className={styles.hoursCol}>
            <h3 className={styles.colTitle}>Jam Buka</h3>
            <ul className={styles.hoursList}>
              <li className={styles.hourItem}>
                <span>Sen – Jum</span>
                <span>10.00 – 21.00</span>
              </li>
              <li className={styles.hourItem}>
                <span>Sabtu</span>
                <span>09.00 – 22.00</span>
              </li>
              <li className={styles.hourItem}>
                <span>Minggu</span>
                <span>09.00 – 22.00</span>
              </li>
            </ul>

            <div className={styles.openStatus}>
              <span className={styles.statusDot} />
              <span>Buka Hari Ini</span>
            </div>
          </div>
        </div>

        {/* ── Bottom bar ──────────────────────────── */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            © {year} Seblak Gotop Slebew. Dibuat dengan{' '}
            <Heart size={13} className={styles.heartIcon} aria-hidden="true" />
            {' '}di Bandung.
          </p>

          {/* Back to top */}
          <button
            id="back-to-top-btn"
            className={styles.backToTop}
            onClick={scrollToTop}
            aria-label="Kembali ke atas"
          >
            <ChevronUp size={18} />
            Ke Atas
          </button>
        </div>
      </div>
    </footer>
  );
}
