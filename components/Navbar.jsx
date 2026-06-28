'use client';

/**
 * Navbar.jsx
 * Responsive navigation bar with mobile hamburger menu and scroll effect.
 * Transparent on top, becomes solid on scroll.
 */

import { useState, useEffect, useCallback } from 'react';
import { Menu, X, Flame } from 'lucide-react';
import styles from './Navbar.module.css';

const NAV_LINKS = [
  { href: '#about',    label: 'Tentang Kami' },
  { href: '#menu',     label: 'Menu'         },
  { href: '#location', label: 'Lokasi'       },
  { href: '#contact',  label: 'Kontak'       },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  /* ── Scroll listener ─────────────────────────────── */
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);

      // Highlight active section
      const sections = NAV_LINKS.map((l) => l.href.replace('#', ''));
      let current = '';
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) current = id;
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  /* ── Lock body scroll when mobile menu is open ────── */
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const handleNavClick = useCallback(
    (e, href) => {
      e.preventDefault();
      closeMobile();
      if (href === '#') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      try {
        const target = document.querySelector(href);
        if (target) {
          const offset = 80;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      } catch (err) {
        console.error('Invalid selector:', href, err);
      }
    },
    [closeMobile],
  );

  return (
    <>
      <nav
        className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}
        role="navigation"
        aria-label="Navigasi utama"
      >
        <div className={`container ${styles.inner}`}>
          {/* ── Logo ──────────────────────────────────── */}
          <a href="#" className={styles.logo} onClick={(e) => handleNavClick(e, '#')}>
            <span className={styles.logoIcon}>
              <Flame size={22} />
            </span>
            <span className={styles.logoText}>
              Seblak<span className={styles.logoAccent}> Gotop Slebew</span>
            </span>
          </a>

          {/* ── Desktop Links ─────────────────────────── */}
          <ul className={styles.navLinks} role="menubar">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href} role="none">
                <a
                  href={href}
                  role="menuitem"
                  className={`${styles.navLink} ${activeSection === href.replace('#', '') ? styles.active : ''}`}
                  onClick={(e) => handleNavClick(e, href)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          {/* ── CTA Button ────────────────────────────── */}
          <a
            href="#menu"
            className={`btn btn-primary ${styles.ctaBtn}`}
            onClick={(e) => handleNavClick(e, '#menu')}
          >
            Pesan Sekarang
          </a>

          {/* ── Mobile Hamburger ─────────────────────── */}
          <button
            id="mobile-menu-toggle"
            className={styles.hamburger}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* ── Mobile Menu Overlay ─────────────────────── */}
      <div
        id="mobile-menu"
        className={`${styles.mobileOverlay} ${mobileOpen ? styles.mobileOpen : ''}`}
        role="dialog"
        aria-label="Menu navigasi mobile"
        aria-modal="true"
      >
        <div className={styles.mobileMenu}>
          <div className={styles.mobileHeader}>
            <span className={styles.logoText}>
              Seblak<span className={styles.logoAccent}> Gotop Slebew</span>
            </span>
            <button
              className={styles.hamburger}
              aria-label="Tutup menu"
              onClick={closeMobile}
            >
              <X size={24} />
            </button>
          </div>

          <ul className={styles.mobileLinks}>
            {NAV_LINKS.map(({ href, label }, i) => (
              <li
                key={href}
                style={{ animationDelay: mobileOpen ? `${i * 0.08 + 0.1}s` : '0s' }}
                className={styles.mobileLinkItem}
              >
                <a
                  href={href}
                  className={`${styles.mobileLink} ${activeSection === href.replace('#', '') ? styles.active : ''}`}
                  onClick={(e) => handleNavClick(e, href)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          <div className={styles.mobileCta}>
            <a
              href="#menu"
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={(e) => handleNavClick(e, '#menu')}
            >
              <Flame size={18} />
              Pesan Sekarang
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
