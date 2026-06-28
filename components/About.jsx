'use client';

/**
 * About.jsx
 * Restaurant description section with story, values, and an image.
 */

import Image from 'next/image';
import { Heart, Award, Users, Flame } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import styles from './About.module.css';

const VALUES = [
  {
    icon: Flame,
    title: 'Pedas Autentik',
    desc: 'Bumbu kencur dan cabai pilihan yang kami racik sendiri setiap hari.',
  },
  {
    icon: Heart,
    title: 'Dibuat dengan Cinta',
    desc: 'Setiap mangkuk dimasak fresh sesuai pesanan, bukan dihangatkan.',
  },
  {
    icon: Award,
    title: 'Kualitas Terjaga',
    desc: 'Bahan-bahan segar pilihan dipilih langsung dari pasar setiap pagi.',
  },
  {
    icon: Users,
    title: 'Komunitas Kami',
    desc: 'Ribuan pelanggan setia yang sudah merasakan nikmatnya Seblak Gotop Slebew.',
  },
];

export default function About() {
  return (
    <section id="about" className={`section ${styles.about}`}>
      <div className="container">
        <div className={styles.grid}>
          {/* ── Image Column ───────────────────────── */}
          <ScrollReveal direction="left" className={styles.imageCol}>
            <div className={styles.imageWrapper}>
              <Image
                src="/seblak-about.jpg"
                alt="Suasana warung Seblak Gotop Slebew"
                fill
                className={styles.image}
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={80}
              />
              {/* Decorative frame */}
              <div className={styles.imageFrame} aria-hidden="true" />

              {/* Floating badge */}
              <div className={styles.floatingBadge} aria-label="Berdiri sejak 2018">
                <span className={styles.badgeYear}>2018</span>
                <span className={styles.badgeText}>Berdiri Sejak</span>
              </div>
            </div>
          </ScrollReveal>

          {/* ── Text Column ────────────────────────── */}
          <div className={styles.textCol}>
            <ScrollReveal direction="right" delay={0.05}>
              <div className="section-header" style={{ textAlign: 'left' }}>
                <p className="section-label">
                  Tentang Kami
                </p>
                <h2 className="section-title">
                  Kisah di Balik{' '}
                  <span className="text-gradient">Setiap Mangkuk</span>
                </h2>
                <div className="divider" style={{ margin: '1rem 0' }} />
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.15}>
              <p className={styles.desc}>
                <strong>Seblak Gotop Slebew</strong> lahir dari kecintaan mendalam terhadap kuliner khas Sunda.
                Didirikan pada tahun 2018, kami hadir dengan misi sederhana: menyajikan seblak pedas
                yang autentik, terjangkau, dan bikin kamu selalu balik lagi.
              </p>
            </ScrollReveal>

            <ScrollReveal direction="right" delay={0.22}>
              <p className={styles.desc}>
                Nama <em>"Slebew"</em> sendiri mewakili sensasi rasa yang heboh, seru, dan kekinian —
                sebuah janji kami bahwa setiap suapan seblak kami akan selalu membuat harimu penuh semangat.
                Bumbu kencur kami diracik sendiri dengan resep turun-temurun yang tak tertandingi.
              </p>
            </ScrollReveal>

            {/* Values Grid */}
            <div className={styles.valuesGrid}>
              {VALUES.map(({ icon: Icon, title, desc }, i) => (
                <ScrollReveal key={title} direction="up" delay={0.1 * i + 0.3}>
                  <div className={styles.valueCard}>
                    <div className={styles.valueIcon}>
                      <Icon size={20} />
                    </div>
                    <div>
                      <h3 className={styles.valueTitle}>{title}</h3>
                      <p className={styles.valueDesc}>{desc}</p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
