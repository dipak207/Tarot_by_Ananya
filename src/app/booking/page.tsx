import BookingForm from '@/components/BookingForm';
import { FiClock, FiShield, FiHeart } from 'react-icons/fi';
import styles from './page.module.css';

export default function BookingPage() {
  return (
    <main className={styles.bookingPage}>
      <div className="container">
        <div className={styles.bookingGrid}>
          <div className={styles.bookingInfo}>
            <span className="label-sm">Reserve Your Space</span>
            <h1 className="display-lg">
              Begin Your <br />
              <em className="text-italic">Celestial Journey</em>
            </h1>
            <p className="body-lg">
              Secure your session with Selene. Whether you seek the clarity of the 
              Tarot, the healing touch of Reiki, or the wisdom of the stars, 
              your transformation starts here.
            </p>
            
            <div className={styles.trustShields}>
              <div className={styles.shieldItem}>
                <FiClock />
                <div>
                  <strong>Flexible Scheduling</strong>
                  <p>We work around your celestial alignment.</p>
                </div>
              </div>
              <div className={styles.shieldItem}>
                <FiShield />
                <div>
                  <strong>Private & Sacred</strong>
                  <p>Your journey is held in the strictest confidence.</p>
                </div>
              </div>
              <div className={styles.shieldItem}>
                <FiHeart />
                <div>
                  <strong>Compassionate Guidance</strong>
                  <p>Heard, seen, and supported in every session.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className={styles.formWrapper}>
            <div className={styles.formHeader}>
              <h3>Session Request</h3>
              <p>Fill in your details and we&rsquo;ll connect within 24 hours.</p>
            </div>
            <BookingForm />
          </div>
        </div>
      </div>
    </main>
  );
}
