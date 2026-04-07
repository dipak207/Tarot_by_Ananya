import Link from 'next/link';
import { HiOutlineMail, HiOutlineLocationMarker } from 'react-icons/hi';
import { FaInstagram, FaPinterestP } from 'react-icons/fa';
import NewsletterForm from './NewsletterForm';
import styles from './Footer.module.css';

export default function Footer() {

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        {/* Brand */}
        <div className={styles.brand}>
          <h3 className={styles.logo}>Celestial Editorial</h3>
          <p className={styles.tagline}>
            Curated sacred wisdom for the modern mystic. An journey inward
            guided by the cosmos.
          </p>
        </div>

        {/* Links Column */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>The Library</h4>
          <Link href="/">About Our Lineage</Link>
          <Link href="/">Privacy Policy</Link>
          <Link href="/">Terms of Service</Link>
        </div>

        {/* Content Column */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Connect</h4>
          <Link href="/">Contact Us</Link>
          <Link href="/" className={styles.socialLink}>
            <FaInstagram size={14} /> Instagram
          </Link>
          <Link href="/" className={styles.socialLink}>
            <FaPinterestP size={14} /> Pinterest
          </Link>
        </div>

        {/* Newsletter */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Celestial Letter</h4>
          <NewsletterForm />
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>© 2024 Celestial Editorial. A holistic Metaphysical Art Practice.</p>
      </div>
    </footer>
  );
}
