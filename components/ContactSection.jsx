'use client';

/**
 * ContactSection.jsx
 * Contact form with validation, loading state, and toast feedback.
 */

import { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { useToast } from './Toast';
import styles from './ContactSection.module.css';

const INITIAL_FORM = {
  name:    '',
  phone:   '',
  message: '',
};

const INITIAL_ERRORS = {
  name:    '',
  phone:   '',
  message: '',
};

function validate(values) {
  const errors = { ...INITIAL_ERRORS };
  if (!values.name.trim())               errors.name    = 'Nama wajib diisi.';
  else if (values.name.trim().length < 2) errors.name   = 'Nama minimal 2 karakter.';

  if (!values.phone.trim())              errors.phone   = 'Nomor WhatsApp wajib diisi.';
  else if (!/^[0-9+\-\s]{8,16}$/.test(values.phone.trim()))
                                         errors.phone   = 'Format nomor tidak valid.';

  if (!values.message.trim())            errors.message = 'Pesan wajib diisi.';
  else if (values.message.trim().length < 10)
                                         errors.message = 'Pesan minimal 10 karakter.';

  return errors;
}

export default function ContactSection() {
  const addToast = useToast();
  const [form, setForm]       = useState(INITIAL_FORM);
  const [errors, setErrors]   = useState(INITIAL_ERRORS);
  const [loading, setLoading] = useState(false);
  const [sent, setSent]       = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    const hasError = Object.values(errs).some(Boolean);

    if (hasError) {
      setErrors(errs);
      addToast({ type: 'error', title: 'Form Tidak Lengkap', message: 'Mohon lengkapi semua field yang diperlukan.' });
      return;
    }

    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1800));
    setLoading(false);
    setSent(true);
    setForm(INITIAL_FORM);
    addToast({
      type:    'success',
      title:   'Pesan Terkirim! 🎉',
      message: 'Kami akan segera menghubungi kamu melalui WhatsApp.',
      duration: 5000,
    });

    // Reset success state after a while
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section id="contact" className={`section ${styles.contact}`}>
      <div className="container">
        <ScrollReveal>
          <div className="section-header">
            <p className="section-label">Hubungi Kami</p>
            <h2 className="section-title">
              Ada <span className="text-gradient">Pertanyaan?</span>
            </h2>
            <div className="divider" />
            <p className="section-desc">
              Kirim pesan kepada kami dan kami akan membalas melalui WhatsApp dalam waktu singkat.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <form
            id="contact-form"
            className={styles.form}
            onSubmit={handleSubmit}
            noValidate
            aria-label="Formulir kontak"
          >
            {/* Name */}
            <div className={styles.field}>
              <label htmlFor="contact-name" className={styles.label}>
                Nama Kamu <span className={styles.required} aria-hidden="true">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Masukkan nama kamu"
                className={`${styles.input} ${errors.name ? styles.inputError : ''}`}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'name-error' : undefined}
                autoComplete="name"
                disabled={loading || sent}
              />
              {errors.name && (
                <span id="name-error" className={styles.errorMsg} role="alert">
                  {errors.name}
                </span>
              )}
            </div>

            {/* Phone */}
            <div className={styles.field}>
              <label htmlFor="contact-phone" className={styles.label}>
                Nomor WhatsApp <span className={styles.required} aria-hidden="true">*</span>
              </label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="Contoh: 081234567890"
                className={`${styles.input} ${errors.phone ? styles.inputError : ''}`}
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? 'phone-error' : undefined}
                autoComplete="tel"
                disabled={loading || sent}
              />
              {errors.phone && (
                <span id="phone-error" className={styles.errorMsg} role="alert">
                  {errors.phone}
                </span>
              )}
            </div>

            {/* Message */}
            <div className={`${styles.field} ${styles.fullWidth}`}>
              <label htmlFor="contact-message" className={styles.label}>
                Pesan <span className={styles.required} aria-hidden="true">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                value={form.message}
                onChange={handleChange}
                rows={5}
                placeholder="Tulis pesanmu di sini... (pesanan, pertanyaan, saran, dll)"
                className={`${styles.input} ${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error' : undefined}
                disabled={loading || sent}
              />
              {errors.message && (
                <span id="message-error" className={styles.errorMsg} role="alert">
                  {errors.message}
                </span>
              )}
            </div>

            {/* Submit */}
            <div className={`${styles.field} ${styles.fullWidth} ${styles.submitWrapper}`}>
              <button
                id="contact-submit"
                type="submit"
                className={`btn btn-primary ${styles.submitBtn} ${sent ? styles.sentBtn : ''}`}
                disabled={loading || sent}
                aria-busy={loading}
              >
                {loading && <span className={styles.spinnerInline} aria-hidden="true" />}
                {sent    && <CheckCircle size={18} />}
                {!loading && !sent && <Send size={18} />}
                {loading ? 'Mengirim...' : sent ? 'Terkirim!' : 'Kirim Pesan'}
              </button>
            </div>
          </form>
        </ScrollReveal>
      </div>
    </section>
  );
}
