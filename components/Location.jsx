'use client';

/**
 * Location.jsx
 * Location section with address, opening hours, directions link,
 * and an embedded Google Maps iframe.
 */

import { MapPin, Clock, Phone, AtSign, ExternalLink, Navigation } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import styles from './Location.module.css';

const HOURS = [
  { day: 'Senin – Jumat', time: '10.00 – 21.00 WIB' },
  { day: 'Sabtu',         time: '09.00 – 22.00 WIB' },
  { day: 'Minggu',        time: '09.00 – 22.00 WIB' },
];

const CONTACT_ITEMS = [
  {
    icon: MapPin,
    label: 'Alamat',
    value: 'Jl. Seblak Gotop No. 88, Kelurahan Slebew, Kecamatan Pedas, Bandung, Jawa Barat 40123',
  },
  {
    icon: Phone,
    label: 'WhatsApp',
    value: '+62 812-3456-7890',
    href: 'https://wa.me/6281234567890',
  },
  {
    icon: AtSign,
    label: 'Instagram',
    value: '@seblakgotopslebew',
    href: 'https://instagram.com/seblakgotopslebew',
  },
];

export default function Location() {
  return (
    <section id="location" className={`section ${styles.location}`}>
      <div className="container">
        {/* ── Section Header ───────────────────────── */}
        <ScrollReveal>
          <div className="section-header">
            <p className="section-label">Lokasi & Jam Buka</p>
            <h2 className="section-title">
              Temukan <span className="text-gradient">Kami di Sini</span>
            </h2>
            <div className="divider" />
            <p className="section-desc">
              Mampir langsung ke warung kami dan rasakan seblak panas yang baru dimasak.
            </p>
          </div>
        </ScrollReveal>

        <div className={styles.grid}>
          {/* ── Info Column ─────────────────────────── */}
          <div className={styles.infoCol}>
            {/* Contact items */}
            <ScrollReveal direction="left" delay={0.05}>
              <div className={styles.infoCard}>
                <h3 className={styles.cardTitle}>Info Kontak</h3>
                <ul className={styles.contactList}>
                  {CONTACT_ITEMS.map(({ icon: Icon, label, value, href }) => (
                    <li key={label} className={styles.contactItem}>
                      <div className={styles.contactIcon}>
                        <Icon size={18} />
                      </div>
                      <div className={styles.contactBody}>
                        <span className={styles.contactLabel}>{label}</span>
                        {href ? (
                          <a
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.contactLink}
                          >
                            {value}
                            <ExternalLink size={12} className={styles.externalIcon} />
                          </a>
                        ) : (
                          <span className={styles.contactValue}>{value}</span>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            {/* Hours */}
            <ScrollReveal direction="left" delay={0.15}>
              <div className={styles.infoCard}>
                <h3 className={styles.cardTitle}>
                  <Clock size={18} className={styles.titleIcon} />
                  Jam Operasional
                </h3>
                <ul className={styles.hoursList}>
                  {HOURS.map(({ day, time }) => (
                    <li key={day} className={styles.hourItem}>
                      <span className={styles.hourDay}>{day}</span>
                      <span className={styles.hourTime}>{time}</span>
                    </li>
                  ))}
                </ul>

                {/* Status indicator */}
                <div className={styles.statusBadge} aria-label="Status warung saat ini">
                  <span className={styles.statusDot} />
                  <span>Buka Hari Ini</span>
                </div>
              </div>
            </ScrollReveal>

            {/* Directions button */}
            <ScrollReveal direction="left" delay={0.25}>
              <a
                id="directions-btn"
                href="https://maps.google.com/?q=Bandung+Jawa+Barat"
                target="_blank"
                rel="noopener noreferrer"
                className={`btn btn-primary ${styles.directionsBtn}`}
              >
                <Navigation size={18} />
                Petunjuk Arah
              </a>
            </ScrollReveal>
          </div>

          {/* ── Map Column ──────────────────────────── */}
          <ScrollReveal direction="right" delay={0.1} className={styles.mapCol}>
            <div className={styles.mapWrapper}>
              <iframe
                title="Lokasi Seblak Gotop Slebew"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126748.29396899752!2d107.60978475!3d-6.914744399999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e6398252477f%3A0x146a1f93d3e815b2!2sBandung%2C%20Jawa%20Barat!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
                className={styles.mapIframe}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                aria-label="Peta lokasi warung Seblak Gotop Slebew di Bandung"
              />
              {/* Map overlay badge */}
              <div className={styles.mapBadge}>
                <MapPin size={14} />
                <span>Seblak Gotop Slebew</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
