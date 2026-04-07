import Image from 'next/image';
import Link from 'next/link';
import { HiArrowRight } from 'react-icons/hi';
import { FiVolume2 } from 'react-icons/fi';
import { BsMoonStars, BsSun, BsStars } from 'react-icons/bs';
import styles from './page.module.css';

export default function TarotPage() {
  return (
    <>
      {/* ═══════ HERO ═══════ */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroContent}>
            <span className="label-sm">Mystical Divination</span>
            <h1 className="display-lg">
              The Arcana of{' '}
              <em className="text-italic">Your Soul</em>
            </h1>
            <p className="body-lg">
              A bridge between the seen and the unseen. Our Tarot
              sessions offer a curated lens into your past, clarity for
              your present, and a map for your unfolding future.
            </p>
            <div className={styles.heroCtas}>
              <Link href="/booking" className="btn-primary">
                Begin Your Journey ✦
              </Link>
              <Link href="#packages" className="btn-tertiary">
                View All Packages <HiArrowRight />
              </Link>
            </div>
          </div>
          <div className={styles.heroImage}>
            <Image
              src="/images/tarot-cards.png"
              alt="Tarot Cards"
              width={520}
              height={400}
              priority
            />
          </div>
        </div>
      </section>

      {/* ═══════ DIVINATION QUOTE ═══════ */}
      <section className={`section ${styles.quote}`}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className={`headline-lg ${styles.quoteText}`}>
            Divination is the art of <em className="text-italic">listening</em> to the
            <br />universe.
          </h2>
          <div className={styles.quoteIcon}>
            <FiVolume2 size={24} />
          </div>
          <p className="body-lg" style={{ maxWidth: '680px', margin: '1.5rem auto 0' }}>
            Tarot is not just a deck of cards. It&rsquo;s a gateway to the human psyche. Each card carries ancient
            archetypes and symbols to which our subconscious is keyed, in and through which the universe
            speaks directly to your inner knowing. Through our sessions, we decode those subtle patterns to
            reveal the threads connecting your yesterday to your tomorrow.
          </p>
        </div>
      </section>

      {/* ═══════ THREE PILLARS ═══════ */}
      <section className={`section ${styles.pillars}`}>
        <div className="container">
          <div className={styles.pillarsGrid}>
            <PillarCard
              icon={<BsMoonStars size={24} />}
              title="Past Reflections"
              description="Embark on the silent echoes of your history. Uncover the lessons you've walked before yet remain unresolved, and start from a space of deep awareness."
            />
            <PillarCard
              icon={<BsSun size={24} />}
              title="Present Clarity"
              description="Navigate the now with precision. Connect with the forces actively shaping your life so you can approach the current crossroads with renewed confidence."
            />
            <PillarCard
              icon={<BsStars size={24} />}
              title="Future Potentials"
              description="Peer behind the curtain to the possibilities that beckon. Illuminate the paths that your choices are weaving so you can step forward with intention."
            />
          </div>
        </div>
      </section>

      {/* ═══════ READING PACKAGES ═══════ */}
      <section className={`section ${styles.packages}`} id="packages">
        <div className="container">
          <span className="label-sm" style={{ textAlign: 'center', display: 'block' }}>Select Your Path</span>
          <h2 className={`headline-lg ${styles.sectionTitle}`}>
            Reading Packages
          </h2>

          <div className={styles.packagesGrid}>
            {/* Single Oracle */}
            <div className={styles.packageCard}>
              <h3 className="title-lg">The Single Oracle</h3>
              <p className={styles.packageSubtitle}>Focused Clarity</p>
              <div className={styles.packagePrice}>$45</div>
              <p className="body-md">
                A deep dive into one pressing matter. Perfect for gaining clarity
                on a single question or area, providing direct and powerful insight
                or direction in minutes.
              </p>
              <Link href="/booking" className="btn-tertiary">
                Book Now <HiArrowRight />
              </Link>
            </div>

            {/* Featured: Celestial Life Path */}
            <div className={`${styles.packageCard} ${styles.featured}`}>
              <span className={styles.featuredBadge}>Most Transformative</span>
              <h3 className="title-lg">The Celestial Life Path</h3>
              <p className={styles.packageSubtitle}>Holistic Divination</p>
              <p className="body-md" style={{ color: 'rgba(255,255,255,0.85)' }}>
                Our signature reading. A comprehensive journey across your past,
                present & future. An in-depth 60 min experience that leaves you
                with profound clarity.
              </p>
              <ul className={styles.featureList}>
                <li>✦ 60 min in-depth session</li>
                <li>✦ Full card integration analysis</li>
                <li>✦ Written follow-up &amp; Ritual Plan</li>
              </ul>
              <div className={styles.packagePrice}>$185</div>
              <Link href="/booking" className="btn-primary" style={{ width: '100%', justifyContent: 'center', background: 'white', color: 'var(--primary)' }}>
                Reserve Your Space ✦
              </Link>
            </div>

            {/* Ethereal General */}
            <div className={styles.packageCard}>
              <h3 className="title-lg">The Ethereal General</h3>
              <p className={styles.packageSubtitle}>Holistic Overview</p>
              <div className={styles.packagePrice}>$95</div>
              <p className="body-md">
                A look at all major areas: Love, Career, Spirit &amp;
                Growth. A balanced reading that covers the full spectrum of your life
                situation at this moment in time.
              </p>
              <Link href="/booking" className="btn-tertiary">
                Book Now <HiArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ HOW WE WORK TOGETHER ═══════ */}
      <section className={`section ${styles.process}`}>
        <div className={`container ${styles.processInner}`}>
          <div className={styles.processImage}>
            <Image
              src="/images/tarot-cards.png"
              alt="Tarot Session"
              width={480}
              height={360}
            />
          </div>
          <div className={styles.processContent}>
            <span className="label-sm">Our Ritual</span>
            <h2 className="headline-lg">
              How we work{' '}
              <em className="text-italic">together</em>
            </h2>
            <div className={styles.processSteps}>
              <ProcessStep
                number="01"
                title="Setting the Intention"
                description="Before we start, you share your deepest inquiry. Together we craft a focused, powerful question
                that acts as a key to unlock the wisdom the cards hold specifically for you."
              />
              <ProcessStep
                number="02"
                title="The Transmission"
                description="During the read, Selene interprets the card images as they fall,
                weaving a narrative directly mapped to your question and life story."
              />
              <ProcessStep
                number="03"
                title="The Afterglow"
                description="We'll summarize key discoveries, and you receive a written follow-up to
                ground your celestial experience and guide you in the days and weeks that follow."
              />
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ CTA BANNER ═══════ */}
      <section className={styles.ctaBanner}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="headline-lg" style={{ color: 'white' }}>
            Ready to unveil the{' '}
            <em className="text-italic">unseen?</em>
          </h2>
          <p className="body-lg" style={{ color: 'rgba(255,255,255,0.85)', maxWidth: '500px', margin: '1rem auto 2rem' }}>
            Your future is a mosaic. Let us help you see the picture it&rsquo;s already
            crafting for you.
          </p>
          <Link href="/booking" className="btn-primary" style={{ background: 'white', color: 'var(--primary)' }}>
            Book Your Tarot Session ✦
          </Link>
          <div className={styles.ctaLinks}>
            <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem' }}>✦ Instant Confirmation</span>
            <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem' }}>✦ Phone only available</span>
          </div>
        </div>
      </section>
    </>
  );
}

/* ── Sub-components ── */
function PillarCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className={styles.pillarCard}>
      <div className={styles.pillarIcon}>{icon}</div>
      <h3 className="title-lg">{title}</h3>
      <p className="body-md">{description}</p>
    </div>
  );
}

function ProcessStep({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className={styles.processStep}>
      <div className={styles.stepNumber}>{number}</div>
      <div>
        <h4 className={styles.stepTitle}>{title}</h4>
        <p className="body-md">{description}</p>
      </div>
    </div>
  );
}
