import Image from 'next/image';
import Link from 'next/link';
import { HiArrowRight } from 'react-icons/hi';
import { FiHeart, FiFeather, FiStar } from 'react-icons/fi';
import { BsFlower1 } from 'react-icons/bs';
import styles from './page.module.css';

export default function ReikiPage() {
  return (
    <>
      {/* ═══════ HERO ═══════ */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroContent}>
            <span className="label-sm">Energy Healing</span>
            <h1 className="display-lg">
              Restore Your{' '}
              <em className="text-italic">Celestial Flow</em>
            </h1>
            <p className="body-lg">
              A bridge between the physical and the subtle. Reiki is an
              ancient Japanese practice that channels universal energy to
              harmonize the mind, body, and spirit.
            </p>
            <Link href="/#contact" className="btn-primary">
              Reserve Experience ✦
            </Link>
          </div>
          <div className={styles.heroImage}>
            <Image
              src="/images/reiki-hands.png"
              alt="Reiki Healing Hands"
              width={520}
              height={400}
              priority
            />
          </div>
        </div>
      </section>

      {/* ═══════ ANCIENT ART ═══════ */}
      <section className={`section ${styles.ancientArt}`}>
        <div className={`container ${styles.ancientArtInner}`}>
          <h2 className="headline-lg">
            The Ancient Art of{' '}
            <em className="text-italic">Quiet Power</em>
          </h2>
          <div className={styles.ancientArtText}>
            <p className="body-lg">
              Reiki (pronounced ray-key) stems from the Japanese words Rei, meaning &ldquo;Universal,&rdquo; and
              Ki, meaning &ldquo;Life Energy.&rdquo; It is a non-invasive, gentle touch therapy that works on the
              principle that an unseen life force energy flows through all.
            </p>
            <p className="body-lg">
              When this energy is high and free-flowing, we feel capable and resilient. When it is blocked,
              we are more likely to feel ill or dis-ease. Our practitioners serve as a conduit for this
              energy, helping your system return to its natural state of equilibrium.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════ HOLISTIC ALCHEMY ═══════ */}
      <section className={`section ${styles.alchemy}`}>
        <div className="container">
          <h2 className={`headline-lg ${styles.sectionTitle}`}>
            Holistic Alchemy
          </h2>
          <p className={`body-md ${styles.sectionSubtitle}`}>
            A trifecta of healing for the modern soul.
          </p>
          <div className={styles.alchemyGrid}>
            <AlchemyCard
              icon={<FiHeart size={28} />}
              title="Physical Vitality"
              description="Promotes faster recovery, reduces chronic pain, and supports the body's natural immune response through deep relaxation."
            />
            <AlchemyCard
              icon={<FiFeather size={28} />}
              title="Emotional Balance"
              description="Gently releases suppressed emotions and tensions, emptying the 'cistern' of the mind to make room for peace and clarity."
            />
            <AlchemyCard
              icon={<FiStar size={28} />}
              title="Spiritual Connection"
              description="Deepen your intuitive connection and strengthen your deeper wisdom. Rediscover a profound sense of purpose and calm."
            />
          </div>
        </div>
      </section>

      {/* ═══════ ATMOSPHERE OF STILLNESS ═══════ */}
      <section className={`section ${styles.atmosphere}`} id="session">
        <div className={`container ${styles.atmosphereInner}`}>
          <div className={styles.atmosphereLeft}>
            <h2 className="headline-lg">
              The Atmosphere
              <br />of{' '}
              <em className="text-italic">Stillness</em>
            </h2>
            <div className={styles.atmosphereDetails}>
              <div className={styles.detailItem}>
                <BsFlower1 size={18} className="text-primary" />
                <span>60 to 90 Minutes of Pure Presence</span>
              </div>
              <div className={styles.detailItem}>
                <BsFlower1 size={18} className="text-primary" />
                <span>Serene, Whisper-Quiet Environment</span>
              </div>
              <div className={styles.detailItem}>
                <BsFlower1 size={18} className="text-primary" />
                <span>Aromatherapy &amp; Soft Celestial Tones</span>
              </div>
            </div>
          </div>
          <div className={styles.atmosphereRight}>
            <div className={styles.expectCard}>
              <h3 className="title-lg">What to Expect</h3>
              <p className="body-md">
                You will be fully clothed lying
                comfortably on a massage table. The
                practitioner gently places hands on or
                just above your body, channeling
                energy. Most report a state between
                wakefulness and profound rest.
              </p>
              <div className={styles.expectPrice}>
                <span className={styles.priceLabel}>Session Exchange</span>
                <span className={styles.priceValue}>$145</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ TESTIMONIAL QUOTE ═══════ */}
      <section className={`section ${styles.testimonialSection}`}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '780px' }}>
          <div className={styles.quoteMarks}>&ldquo;&rdquo;</div>
          <blockquote className={styles.testimonialQuote}>
            <em className="text-italic">
              &ldquo;I arrived with a heavy heart and a mind that
              wouldn&rsquo;t stop racing. During my session, I felt a
              warm, golden sensation washing over me. For the
              first time in years, the noise just... stopped. I left
              feeling lighter, as if I had finally put down a
              weight I didn&rsquo;t know I was carrying.&rdquo;
            </em>
          </blockquote>
          <div className={styles.testimonialAuthor}>
            <div className={styles.authorAvatar}>
              <FiHeart size={18} />
            </div>
            <div>
              <strong>Elena Vasquez</strong>
              <p className="body-md">Reiki Session Client</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ── Sub-component ── */
function AlchemyCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className={styles.alchemyCard}>
      <div className={styles.alchemyIcon}>{icon}</div>
      <h3 className="title-lg">{title}</h3>
      <p className="body-md">{description}</p>
    </div>
  );
}
