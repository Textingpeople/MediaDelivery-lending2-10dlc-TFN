'use client';

import { useState } from 'react';
import Link from 'next/link';
import Nav from '../components/Nav';
import Footer from '../components/Footer';

// Fixed demo Employer ID used to validate signups
const DEMO_EMPLOYER_ID = '1234';

// Email validation
function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function SignupPage() {
  const [formData, setFormData] = useState({ name: '', email: '', employerId: '', phone: '' });
  const [emailError, setEmailError] = useState('');
  const [employerIdError, setEmployerIdError] = useState('');
  const [accountNotifications, setAccountNotifications] = useState(false);
  const [customerCare, setCustomerCare] = useState(false);
  const [phoneError, setPhoneError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (name === 'email') setEmailError('');
    if (name === 'employerId') setEmployerIdError('');
    if (name === 'phone') setPhoneError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;
    if (!isValidEmail(formData.email)) {
      setEmailError('Please enter a valid email address (e.g. jane@company.com)');
      return;
    }
    if (formData.employerId.trim() !== DEMO_EMPLOYER_ID) {
      setEmployerIdError('Invalid Employer ID. Please check your onboarding email and try again.');
      return;
    }
    if (accountNotifications || customerCare) {
      const digits = formData.phone.replace(/\D/g, '');
      const tenDigits = digits.length === 11 && digits.startsWith('1') ? digits.slice(1) : digits;
      if (tenDigits.length !== 10) {
        setPhoneError('Enter a valid mobile number to receive texts.');
        return;
      }
    }
    setPhoneError('');
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
    }, 1500);
  };

  const steps = [
    { label: 'Your Info', desc: 'Tell us who you are' },
    { label: 'Employer', desc: 'Connect your employer' },
    { label: 'Savings Alerts', desc: 'Set up notifications' },
  ];

  return (
    <div style={{ background: 'var(--ivory)', color: 'var(--charcoal)' }}>
      <Nav />

      <div className="min-h-screen grid md:grid-cols-2">

        {/* ── LEFT: Forest panel ── */}
        <div
          className="relative hidden md:flex flex-col justify-between p-12 pt-32"
          style={{ background: 'linear-gradient(135deg, #0A1F1A 0%, #0F2E26 50%, #143D32 100%)' }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
            
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(26,122,82,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(26,122,82,0.15) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

          <div className="relative z-10">
            <p className="font-mono-label mb-8" style={{ color: 'rgba(241,248,244,0.45)', fontSize: '0.65rem' }}>
              Employee Onboarding
            </p>
            <h2 className="headline-lg text-white mb-6" style={{ maxWidth: '380px' }}>
              Your safety net
              <br />
              <em className="italic-accent">starts here.</em>
            </h2>
            <p style={{ color: 'rgba(241,248,244,0.6)', fontSize: '0.95rem', lineHeight: 1.8, maxWidth: '320px' }}>
              Create your Nest Builder Finance account and join your employer&apos;s savings program in minutes. Set goals, get payday reminders and build an emergency fund at your own pace.
            </p>
          </div>

          {/* Steps overview */}
          <div className="relative z-10 space-y-4">
            {steps.map((s, i) => (
              <div key={i} className="flex items-center gap-4">
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: 'var(--olive)' }}
                />
                <div>
                  <p style={{ color: 'var(--ivory)', fontWeight: 600, fontSize: '0.85rem' }}>
                    {s.label}
                  </p>
                  <p style={{ color: 'rgba(241,248,244,0.35)', fontSize: '0.75rem' }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT: Form panel ── */}
        <div className="flex flex-col justify-center px-6 py-24 md:px-12 lg:px-16" style={{ background: 'var(--ivory)' }}>
          <div className="max-w-md w-full mx-auto">

            {submitStatus === 'success' ? (
              <div className="text-center py-12">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
                  style={{ background: 'rgba(26,122,82,0.12)' }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--olive)" strokeWidth="2">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="headline-md mb-4" style={{ color: 'var(--forest)' }}>
                  You&apos;re all set.
                </h2>
                <p style={{ color: 'rgba(10,31,26,0.55)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: '2rem' }}>
                  Your account has been created. Check your email for next steps to access your savings dashboard.
                </p>
                <Link href="/" className="btn-forest">
                  Back to Home
                </Link>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <p className="font-mono-label mb-4" style={{ color: 'var(--olive)', fontSize: '0.65rem' }}>
                  Create Your Account
                </p>
                <h1 className="headline-md mb-2" style={{ color: 'var(--forest)', fontSize: '1.75rem' }}>
                  Join your employer&apos;s
                  <br />
                  <em className="italic-accent">savings program.</em>
                </h1>
                <p style={{ color: 'rgba(10,31,26,0.5)', fontSize: '0.85rem', lineHeight: 1.7, marginBottom: '2rem' }}>
                  Enter your details and Employer ID, then choose your text preferences. Text alerts are optional, and you can create your account without them.
                </p>

                <div className="space-y-4 mb-5">
                  <div>
                    <label className="font-mono-label block mb-2" style={{ color: 'var(--olive)', fontSize: '0.6rem' }}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Jane Smith"
                      className="w-full px-4 py-3 rounded-xl text-sm"
                      style={{
                        background: 'rgba(10,31,26,0.04)',
                        border: '1px solid rgba(10,31,26,0.12)',
                        color: 'var(--charcoal)',
                        outline: 'none',
                        fontFamily: 'Inter, sans-serif',
                      }}
                    />
                  </div>
                  <div>
                    <label className="font-mono-label block mb-2" style={{ color: 'var(--olive)', fontSize: '0.6rem' }}>
                      Work Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="jane@company.com"
                      className="w-full px-4 py-3 rounded-xl text-sm"
                      style={{
                        background: 'rgba(10,31,26,0.04)',
                        border: `1px solid ${emailError ? '#dc2626' : 'rgba(10,31,26,0.12)'}`,
                        color: 'var(--charcoal)',
                        outline: 'none',
                        fontFamily: 'Inter, sans-serif',
                      }}
                    />
                    {emailError && (
                      <p style={{ fontSize: '0.72rem', color: '#dc2626', marginTop: '0.4rem' }}>{emailError}</p>
                    )}
                  </div>
                  <div>
                    <label className="font-mono-label block mb-2" style={{ color: 'var(--olive)', fontSize: '0.6rem' }}>
                      Employer ID *
                    </label>
                    <input
                      type="text"
                      name="employerId"
                      required
                      value={formData.employerId}
                      onChange={handleChange}
                      placeholder="Employer ID"
                      className="w-full px-4 py-3 rounded-xl text-sm"
                      style={{
                        background: 'rgba(10,31,26,0.04)',
                        border: `1px solid ${employerIdError ? '#dc2626' : 'rgba(10,31,26,0.12)'}`,
                        color: 'var(--charcoal)',
                        outline: 'none',
                        fontFamily: 'JetBrains Mono, monospace',
                        letterSpacing: '0.05em',
                      }}
                    />
                    {employerIdError ? (
                      <p style={{ fontSize: '0.72rem', color: '#dc2626', marginTop: '0.4rem' }}>{employerIdError}</p>
                    ) : (
                      <p style={{ fontSize: '0.7rem', color: 'rgba(10,31,26,0.4)', marginTop: '0.4rem' }}>
                        Find your Employer ID in your onboarding email or ask your HR team.
                      </p>
                    )}
                  </div>
                </div>

                {/* What you'll receive */}
                <div
                  className="rounded-xl p-4 mb-5"
                  style={{ background: 'rgba(26,122,82,0.06)', border: '1px solid rgba(26,122,82,0.12)' }}
                >
                  <p className="font-mono-label mb-3" style={{ color: 'var(--olive)', fontSize: '0.6rem' }}>
                    What Nest Coach will text you
                  </p>
                  <div className="space-y-2">
                    {[
                      { icon: '🎯', text: 'Goal progress updates on the savings goals you set' },
                      { icon: '🌱', text: 'Emergency fund milestones, like being halfway there' },
                      { icon: '📅', text: 'Payday savings reminders on your pay schedule' },
                      { icon: '🔔', text: 'Account notifications and important updates' },
                      { icon: '✨', text: 'Promotional (if selected): new program features and monthly savings challenges' },
                    ].map((item, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <span style={{ fontSize: '0.85rem' }}>{item.icon}</span>
                        <p style={{ fontSize: '0.78rem', color: 'rgba(10,31,26,0.65)', lineHeight: 1.5 }}>{item.text}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Phone */}
                <div className="mb-5">
                  <label className="font-mono-label block mb-2" style={{ color: 'var(--olive)', fontSize: '0.6rem' }}>
                    Mobile Phone Number (required if you opt in to texts)
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="(555) 555-5555"
                    className="w-full px-4 py-3 rounded-xl text-sm"
                    style={{
                      background: 'rgba(10,31,26,0.04)',
                      border: `1px solid ${phoneError ? '#dc2626' : 'rgba(10,31,26,0.12)'}`,
                      color: 'var(--charcoal)',
                      outline: 'none',
                      fontFamily: 'Inter, sans-serif',
                    }}
                  />
                  {phoneError ? (
                    <p style={{ fontSize: '0.72rem', color: '#dc2626', marginTop: '0.4rem' }}>{phoneError}</p>
                  ) : (
                    <p style={{ fontSize: '0.7rem', color: 'rgba(10,31,26,0.4)', marginTop: '0.4rem' }}>
                      If you opt in below, this is the number Nest Builder Finance will use to send you text alerts.
                    </p>
                  )}
                </div>

                {/* Terms */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="termsAgreement"
                      required
                      className="mt-1 w-4 h-4 rounded flex-shrink-0"
                      style={{ accentColor: 'var(--olive)' }}
                    />
                    <label htmlFor="termsAgreement" style={{ fontSize: '0.75rem', color: 'rgba(10,31,26,0.5)', lineHeight: 1.6 }}>
                      I have read and agree to the{' '}
                      <Link href="/privacy" style={{ color: 'var(--olive)', textDecoration: 'underline' }}>Privacy Policy</Link>
                      {' '}and{' '}
                      <Link href="/terms" style={{ color: 'var(--olive)', textDecoration: 'underline' }}>Terms of Service</Link>. *
                    </label>
                  </div>
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="accountNotifications"
                      checked={accountNotifications}
                      onChange={e => setAccountNotifications(e.target.checked)}
                      className="mt-1 w-4 h-4 rounded flex-shrink-0"
                      style={{ accentColor: 'var(--olive)' }}
                    />
                    <label htmlFor="accountNotifications" style={{ fontSize: '0.72rem', color: 'rgba(10,31,26,0.45)', lineHeight: 1.6 }}>
                      By checking this box, I agree to receive Transactional Account Notification SMS messages from Nest Builder Finance at the phone number provided. I understand I may opt out at any time by replying STOP. Reply HELP for help. Message and data rates may apply. Message frequency varies. Opting in is optional and not required to submit this form. Consent is not required as a condition of purchasing any products or services.
                    </label>
                  </div>
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="customerCare"
                      checked={customerCare}
                      onChange={e => setCustomerCare(e.target.checked)}
                      className="mt-1 w-4 h-4 rounded flex-shrink-0"
                      style={{ accentColor: 'var(--olive)' }}
                    />
                    <label htmlFor="customerCare" style={{ fontSize: '0.72rem', color: 'rgba(10,31,26,0.45)', lineHeight: 1.6 }}>
                      By checking this box, I agree to receive Promotional Marketing SMS messages from Nest Builder Finance at the phone number provided, including special offers and exclusive updates. I understand I may opt out at any time by replying STOP. Reply HELP for help. Message and data rates may apply. Message frequency varies. Opting in is optional and not required to submit this form. Consent is not required as a condition of purchasing any products or services.
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-forest w-full justify-center"
                  style={{ opacity: isSubmitting ? 0.6 : 1, cursor: isSubmitting ? 'not-allowed' : 'pointer' }}
                >
                  {isSubmitting ? 'Creating Account…' : 'Create Account'}
                  {!isSubmitting && (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
