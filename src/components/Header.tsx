'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import styles from './Header.module.css';

const navLinks = [
  { label: 'TAROT', href: '/tarot' },
  { label: 'HOME', href: '/' },
  { label: 'NUMEROLOGY & ASTROLOGY', href: '/numerology' },
  { label: 'REIKI', href: '/reiki' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.logo}>
          Celestial Editorial
        </Link>

        <nav className={`${styles.nav} ${mobileOpen ? styles.open : ''}`}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${styles.navLink} ${
                pathname === link.href ? styles.active : ''
              }`}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/booking" className={`btn-primary ${styles.ctaMobile}`} onClick={() => setMobileOpen(false)}>
            Book a Session
          </Link>
        </nav>

        <Link href="/booking" className={`btn-primary ${styles.cta}`}>
          Book a Session
        </Link>

        <button
          className={styles.burger}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          {mobileOpen ? <HiX size={26} /> : <HiMenuAlt3 size={26} />}
        </button>
      </div>
    </header>
  );
}
