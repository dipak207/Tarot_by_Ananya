import Image from 'next/image';
import Link from 'next/link';
import { HiArrowRight } from 'react-icons/hi';
import { FiCompass, FiHash, FiHeart, FiBriefcase } from 'react-icons/fi';
import { BsStars, BsCalendar3, BsClock, BsGeoAlt } from 'react-icons/bs';
import styles from './page.module.css';

export default function NumerologyPage() {
  return (
    <>
      {/* ═══════ HERO ═══════ */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroContent}>
            <h1 className="display-lg">
              Your{' '}
              <em className="text-italic text-primary">Celestial</em>
              <br />
              <em className="text-italic">Blueprint</em>
            </h1>
            <p className="body-lg">
              Discover the mathematical soul of your existence. Our
              comprehensive Numerology and Astrology analysis decodes
              the vibrations of your birth to reveal the path intended for you.
            </p>
            <div className={styles.heroTag}>
              <BsStars size={16} className="text-gold" />
              <span>Decoded in the stars, decoded by us.</span>
            </div>
          </div>
          <div className={styles.heroImage}>
            <Image
              src="/images/astrology-globe.png"
              alt="Celestial Globe"
              width={480}
              height={480}
              priority
            />
            <Link href="#analysis" className="btn-secondary" style={{ marginTop: '1rem' }}>
              View the Offerings <HiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════ BEYOND THE SUN SIGN ═══════ */}
      <section className={`section ${styles.beyondSun}`}>
        <div className={`container ${styles.beyondSunInner}`}>
          <div className={styles.beyondSunCards}>
            <Link href="#natal-info" className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <FiCompass size={22} />
              </div>
              <h4>Natal Degrees</h4>
            </Link>
            <Link href="#life-path-info" className={styles.featureCard}>
              <div className={styles.featureIcon}>
                <FiHash size={22} />
              </div>
              <h4>Life Path Numbers</h4>
            </Link>
          </div>
          <div className={styles.beyondSunText}>
            <h2 className="headline-lg">
              Beyond the Sun Sign
            </h2>
            <p className="body-lg">
              Your birth chart is a complete mirror of the heavens at the exact
              moment you took your first breath. It is a complex tapestry of planets,
              houses, and aspects that form your unique energetic signature.
            </p>
            <p className="body-lg">
              Through our dual Numerology-Astrology approach, we don&rsquo;t just
              tell you who you are; we show you your potential. We map out the
              way you live and how to harness your inner energy for true fulfillment,
              alignment.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════ DOMAINS OF DISCOVERY ═══════ */}
      <section className={`section ${styles.domains}`}>
        <div className="container">
          <span className="label-sm" style={{ textAlign: 'center', display: 'block' }}>The Pillars of Self</span>
          <h2 className={`headline-lg ${styles.sectionTitle}`}>
            Domains of Discovery
          </h2>
          <div className={styles.domainsGrid}>
            <div className={styles.domainCard}>
              <div className={styles.domainIcon}>
                <FiBriefcase size={24} />
              </div>
              <h3 className="title-lg">
                Vocation &amp;
                <br />Prosperity
              </h3>
              <p className="body-md">
                Map your professional soul and career path.
                Discover which building energies drive
                growth and what&rsquo;s blocking flow to your true
                calling.
              </p>
              <Link href="#analysis" className="btn-tertiary text-primary">
                Explore Career <HiArrowRight />
              </Link>
            </div>
            <div className={`${styles.domainCard} ${styles.domainFeatured}`}>
              <div className={styles.domainImageWrap}>
                <Image
                  src="/images/guide-portrait.png"
                  alt="Love & Marriage"
                  width={400}
                  height={280}
                />
              </div>
              <h3 className="title-lg" style={{ color: 'white' }}>
                Love, Marriage
                <br />&amp; Dynasty
              </h3>
              <p className="body-md" style={{ color: 'rgba(255,255,255,0.8)' }}>
                Understand the celestial dynamics of your
                partnerships. Unravel your soul&rsquo;s blueprint for
                love, compatibility, and ancestral lineage
                with deep karmic insight.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ SACRED CIPHER (Detailed Info) ═══════ */}
      <section className={`section ${styles.cipher}`}>
        <div className="container">
          <div className={styles.infoGrid}>
            <div id="life-path-info" className={styles.infoBlock}>
              <div className={styles.infoLabel}>Destiny Map</div>
              <h3 className="headline-sm">Life Path Number</h3>
              <p className="body-lg">
                Your Life Path Number is the most significant coordinate on your 
                celestial roadmap. It is calculated from the sum of your full 
                birth date and represents the core lessons you are here to learn, 
                your major challenges, and the specific path you are destined to 
                walk toward your highest potential.
              </p>
            </div>
            
            <div id="natal-info" className={styles.infoBlock}>
              <div className={styles.infoLabel}>Innate Tools</div>
              <h3 className="headline-sm">Natal Numbers</h3>
              <p className="body-lg">
                While the Life Path describes your direction, your Natal Numbers 
                describe the vibrations you were born with. These individual digits 
                from your birth day, month, and year represent your innate talents, 
                immediate character traits, and the specialized "toolkit" your soul 
                brought into this physical realm.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ DIVINE LIFE PURPOSE ═══════ */}
      <section className={`section ${styles.purpose}`}>
        <div className={`container ${styles.purposeInner}`}>
          <div className={styles.purposeContent}>
            <h2 className="headline-lg">
              <em className="text-italic">Divine Life Purpose</em>
            </h2>
            <p className="body-lg">
              The North Node reveals your destiny, your Life Path numbers confirm the map. This
              deep-dive reading focuses on the &ldquo;Why&rdquo; of your existence, harnessing the age of
              ancient wisdom to illuminate your long-term cosmic purpose.
            </p>
          </div>
          <div className={styles.purposeIcon}>
            <FiCompass size={40} />
          </div>
        </div>
      </section>

      {/* ═══════ INITIATE YOUR ANALYSIS ═══════ */}
      <section className={`section ${styles.analysis}`} id="analysis">
        <div className={`container ${styles.analysisInner}`}>
          <h2 className={`headline-lg ${styles.sectionTitle}`}>
            Initiate Your Analysis
          </h2>
          <p className={`body-md ${styles.sectionSubtitle}`}>
            To chart your course accurately, the cosmos requires precision. Please have your birth
            data ready for the next step.
          </p>
          <div className={styles.analysisFields}>
            <div className={styles.analysisField}>
              <BsCalendar3 size={24} className="text-primary" />
              <span className={styles.fieldLabel}>Birth Date</span>
              <span className={styles.fieldHint}>Day, Month, Year</span>
            </div>
            <div className={styles.analysisField}>
              <BsClock size={24} className="text-primary" />
              <span className={styles.fieldLabel}>Exact Time</span>
              <span className={styles.fieldHint}>To the closest minute</span>
            </div>
            <div className={styles.analysisField}>
              <BsGeoAlt size={24} className="text-primary" />
              <span className={styles.fieldLabel}>Birth Place</span>
              <span className={styles.fieldHint}>City and country</span>
            </div>
          </div>
          <Link href="/booking" className="btn-primary" style={{ margin: '0 auto', display: 'flex', width: 'fit-content' }}>
            Begin My Journey — $150
          </Link>
        </div>
      </section>
    </>
  );
}
