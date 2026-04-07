'use client';
import { toast } from 'react-toastify';
import styles from './Footer.module.css';

export default function NewsletterForm() {
  const handleSubscribe = () => {
    toast.success("Welcome to the Celestial Letter! Check your inbox for cosmic updates.");
  };

  return (
    <div className={styles.newsletter}>
      <input
        type="email"
        placeholder="Email Address"
        className="input-field"
      />
      <button 
        className={styles.sendBtn} 
        aria-label="Subscribe"
        onClick={handleSubscribe}
      >
        →
      </button>
    </div>
  );
}
