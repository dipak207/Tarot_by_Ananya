'use client';
import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { HiArrowRight } from 'react-icons/hi';
import { FiStar, FiMoon, FiSun } from 'react-icons/fi';
import { HiOutlineMail, HiOutlinePhone } from 'react-icons/hi';
import { FaWhatsapp } from 'react-icons/fa';
import { toast } from 'react-toastify';
import BookingForm from '@/components/BookingForm';
import styles from './page.module.css';

export default function Home() {
  return (
    <>
      {/* ═══════ HERO ═══════ */}
      <section className={styles.hero}>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroContent}>
            <span className="label-sm">Divine Whispers for the Soul</span>
            <h1 className="display-lg">
              The Universe{' '}
              <em className="text-italic">Whispers</em>
              <br />
              <em className="text-italic">Your Name</em>
            </h1>
            <p className="body-lg">
              Step into a realm where ancient wisdom and divination meet modern
              healing. Discover the celestial guidance that defines your
              destiny and unlock the transformative power of your star-born
              alignment.
            </p>
            <div className={styles.heroCtas}>
              <Link href="#contact" className="btn-primary">
                Book a Session ✦
              </Link>
              <Link href="#offerings" className="btn-secondary">
                Explore Services <HiArrowRight />
              </Link>
            </div>
          </div>
          <div className={styles.heroImage}>
            <div className={styles.imageWrapper}>
              <Image
                src="/images/hero-main.jpg"
                alt="Celestial Tarot Reading"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 580px"
                className={styles.mainImage}
              />
              <div className={styles.imageOverlay}></div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════ SACRED OFFERINGS ═══════ */}
      <section className={`section ${styles.offerings}`} id="offerings">
        <div className="container">
          <span className="label-sm" style={{ textAlign: 'center', display: 'block' }}>What We Offer</span>
          <h2 className={`headline-lg ${styles.sectionTitle}`}>
            Sacred Offerings
          </h2>
          <p className={`body-md ${styles.sectionSubtitle}`}>
            Harness the wisdom of the ages through sacred card readings &
            celestial healing to re-energize, re-align and find your unique life in
            this universe.
          </p>
          <div className={styles.offeringsGrid}>
            <OfferingCard
              icon={<FiStar size={28} />}
              title="Intuitive Tarot"
              description="Deeply engaging and transformational readings, providing insights into your past, present and future with remarkable accuracy."
              link="/tarot#packages"
              linkText="View Reading Options →"
            />
            <OfferingCard
              icon={<FiMoon size={28} />}
              title="Celestial Reiki"
              description="Pair Mikao Usui's pure Reiki to align the body's chakras, cleanse blocked energy pathways & restore vibrant inner peace."
              link="/reiki"
              linkText="Learn about Reiki →"
            />
            <OfferingCard
              icon={<FiSun size={28} />}
              title="Natal Astrology"
              description="Unravel the cosmic blueprint encoded in your birth chart with personalized astrology and numerology readings."
              link="/numerology#analysis"
              linkText="Explore Your Chart →"
            />
          </div>
        </div>
      </section>

      {/* ═══════ MEET THE GUIDE ═══════ */}
      <section className={`section ${styles.guide}`}>
        <div className={`container ${styles.guideInner}`}>
          <div className={styles.guideImage}>
            <Image
              src="/images/guide-portrait.png"
              alt="Selene — Your Celestial Guide"
              width={440}
              height={540}
            />
            <blockquote className={styles.guideQuote}>
              &ldquo;The stars don&rsquo;t compel, they incite.&rdquo;
            </blockquote>
          </div>
          <div className={styles.guideContent}>
            <span className="label-sm">Your Guide</span>
            <h2 className="headline-lg">
              Meet Selene,
              <br />
              <em className="text-italic">Your Celestial Guide</em>
            </h2>
            <p className="body-lg">
              For over fifteen years, Selene has walked the path of the mystic, bridging
              the gap between the material world and the celestial. Professionally trained
              under the guidance of Priya Sharma, she has dedicated her practice to the
              pursuit of truth in its purest, most crystalline form.
            </p>
            <p className="body-lg">
              Whether it&rsquo;s tarot cards, reiki healing journeys, astrology, and numerology,
              you will find in her an unwavering beacon. Beyond illuminating your path,
              she will hold the lantern aloft so you can find
              your own direction in the dark.
            </p>
            <Link href="#contact" className="btn-tertiary">
              Connect ✦ <HiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════ TESTIMONIALS ═══════ */}
      <section className={`section ${styles.testimonials}`}>
        <div className="container">
          <h2 className={`headline-lg ${styles.sectionTitle}`}>
            <em className="text-italic">Echoes of the Soul</em>
          </h2>
          <p className={`body-md ${styles.sectionSubtitle}`}>
            Through their words, discover how our community experiences mystical
            clarity and deep inner transformation.
          </p>
          <div className={styles.testimonialGrid}>
            <TestimonialCard
              stars={5}
              text="My reading with Selene was a pivotal moment. She validated feelings I'd been struggling with and gave me clarity on a career decision. The depth and specificity of her insights was remarkable."
              name="Amara V."
              type="Tarot Reading"
            />
            <TestimonialCard
              stars={5}
              text="I went in skeptical, but left utterly transformed. The reiki session was unlike anything I've ever experienced. A warmth spread through me and I felt years of tension simply dissolve."
              name="Priya L."
              type="Reiki Session"
            />
            <TestimonialCard
              stars={5}
              text="Finally, someone who makes numerology practical. My birth chart analysis revealed insights about career blocks I'd sensed for years. The session gave me a clear action plan."
              name="Lucas R."
              type="Natal Chart"
            />
          </div>
        </div>
      </section>

      {/* ═══════ CONTACT / BEGIN YOUR JOURNEY ═══════ */}
      <section className={`section ${styles.contact}`} id="contact">
        <div className={`container ${styles.contactInner}`}>
          <div className={styles.contactInfo}>
            <h2 className="headline-lg">
              Begin Your Journey
            </h2>
            <p className="body-lg">
              Your path to clarity is just a message away. Fill the form or
              use our contact details and let the celestial guidance begin.
            </p>
            <div className={styles.contactDetails}>
              <div className={styles.contactItem}>
                <HiOutlineMail size={20} />
                <span>celestial.editorial@cosmos.com</span>
              </div>
              <div className={styles.contactItem}>
                <HiOutlinePhone size={20} />
                <span>Sessions: M-F | 10am onwards <span className={styles.whatsappNote}>(WhatsApp Available)</span></span>
              </div>
            </div>
          </div>
          <BookingForm />
        </div>
      </section>
    </>
  );
}

/* ── Sub-components ── */
function OfferingCard({
  icon,
  title,
  description,
  link,
  linkText,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
  linkText: string;
}) {
  return (
    <div className={styles.offeringCard}>
      <div className={styles.offeringIcon}>{icon}</div>
      <h3 className="title-lg">{title}</h3>
      <p className="body-md">{description}</p>
      <Link href={link} className="btn-tertiary">
        {linkText}
      </Link>
    </div>
  );
}

function TestimonialCard({
  stars,
  text,
  name,
  type,
}: {
  stars: number;
  text: string;
  name: string;
  type: string;
}) {
  return (
    <div className={styles.testimonialCard}>
      <div className={styles.stars}>
        {Array.from({ length: stars }).map((_, i) => (
          <FiStar key={i} size={14} fill="var(--gold-accent)" color="var(--gold-accent)" />
        ))}
      </div>
      <p className="body-md">&ldquo;{text}&rdquo;</p>
      <div className={styles.testimonialAuthor}>
        <strong>{name}</strong>
        <span className="label-sm">{type}</span>
      </div>
    </div>
  );
}
