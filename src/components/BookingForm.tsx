'use client';
import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { toast } from 'react-toastify';
import styles from './BookingForm.module.css';

export default function BookingForm({ defaultService = "" }: { defaultService?: string }) {
  const [countryCode, setCountryCode] = useState('+91');
  
  const phoneConfigs: Record<string, { pattern: string; title: string; placeholder: string }> = {
    '+91': { pattern: '[6-9][0-9]{9}', title: 'Indian mobile number (10 digits starting with 6-9)', placeholder: '98765 43210' },
    '+1': { pattern: '[0-9]{10}', title: 'US phone number (10 digits)', placeholder: '202 555 0123' },
    '+44': { pattern: '[0-9]{10}', title: 'UK mobile number (10 digits)', placeholder: '7911 123456' },
    '+61': { pattern: '[0-9]{9}', title: 'AU phone number (9 digits)', placeholder: '412 345 678' },
    '+971': { pattern: '[0-9]{9}', title: 'UAE phone number (9 digits)', placeholder: '50 123 4567' },
  };

  const config = phoneConfigs[countryCode] || phoneConfigs['+91'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);
    
    // Extract data
    const data = {
      name: (formData.get('name') as string),
      email: (formData.get('email') as string),
      phone: (formData.get('phone') as string),
      countryCode: countryCode,
      service: (formData.get('service') as string),
      message: (formData.get('message') as string),
    };

    const loadingToast = toast.loading("Sending your inquiry to the cosmos...");

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        toast.update(loadingToast, {
          render: "Your message has been delivered! We'll connect soon.",
          type: "success",
          isLoading: false,
          autoClose: 5000,
        });
        form.reset();
      } else {
        const errData = await response.json();
        throw new Error(errData.message || 'Failed to send');
      }
    } catch (error: any) {
      toast.update(loadingToast, {
        render: error.message || "The celestial lines are busy right now. Please try again later.",
        type: "error",
        isLoading: false,
        autoClose: 5000,
      });
    }
  };

  return (
    <form className={styles.contactForm} onSubmit={handleSubmit}>
      <input type="text" name="name" placeholder="Full Name" className="input-field" required />
      <input type="email" name="email" placeholder="Email" className="input-field" required />
      
      <div className={styles.phoneGroupContainer}>
        <div className={styles.phoneGroup}>
          <select 
            className={styles.countryCode} 
            value={countryCode} 
            onChange={(e) => setCountryCode(e.target.value)}
          >
            <option value="+91">+91 (IN)</option>
            <option value="+1">+1 (US)</option>
            <option value="+44">+44 (UK)</option>
            <option value="+61">+61 (AU)</option>
            <option value="+971">+971 (UAE)</option>
          </select>
          <input
            type="tel"
            name="phone"
            placeholder={config.placeholder}
            className="input-field"
            required
            pattern={config.pattern}
            title={config.title}
          />
        </div>
        <span className={styles.inputHint}>
          <FaWhatsapp size={12} /> Also available on WhatsApp
        </span>
      </div>

      <select className="input-field" name="service" defaultValue={defaultService} required>
        <option value="" disabled>
          Select a Service
        </option>
        <option value="Tarot Reading">Tarot Reading</option>
        <option value="Reiki Healing">Reiki Healing</option>
        <option value="Numerology & Astrology">Numerology & Astrology</option>
      </select>

      <textarea name="message" placeholder="How can I help you today?" className="input-field" required />
      
      <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
        Reserve My Session ✦
      </button>
    </form>
  );
}
