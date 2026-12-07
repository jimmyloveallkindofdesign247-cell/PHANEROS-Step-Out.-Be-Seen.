import { CheckCircle2, Mail, MessageCircle, Send } from 'lucide-react';
import { useState } from 'react';
import { isValidEmail } from '../utils/commerce';

export function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [enquiryType, setEnquiryType] = useState<
    'Business' | 'Collaboration' | 'Customer Support'
  >('Business');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sent, setSent] = useState(false);

  const [newsEmail, setNewsEmail] = useState('');
  const [newsStatus, setNewsStatus] = useState<'idle' | 'saved' | 'error'>('idle');

  const handleEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (name.trim().length < 2 || !isValidEmail(email) || message.trim().length < 10) {
      setError('Please enter your name, a valid email, and at least 10 characters in your message.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, enquiryType, message }),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) {
        setError(data.error ?? 'Failed to send enquiry.');
      } else {
        setSent(true);
        setName('');
        setEmail('');
        setPhone('');
        setMessage('');
      }
    } catch {
      setError('Unable to reach server. Please try WhatsApp or email directly.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(newsEmail)) {
      setNewsStatus('error');
      return;
    }
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsEmail }),
      });
      if (res.ok) {
        setNewsStatus('saved');
        setNewsEmail('');
      } else {
        setNewsStatus('error');
      }
    } catch {
      setNewsStatus('error');
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <div className="border-b border-white/10 pb-8 space-y-2">
        <p className="text-xs uppercase tracking-[0.18em] text-[#A37F3F]">
          Direct Channels &amp; Enquiries
        </p>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Contact The Phaneros Order
        </h1>
        <p className="max-w-2xl text-sm text-white/75">
          Reach our Lagos studio for commercial orders, creative collaborations, wholesale partnerships, and multi-venture enquiries.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Direct Channels */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-xl border border-white/10 bg-[#141716]/90 p-6 space-y-5">
            <h2 className="font-display text-lg font-bold text-white">
              Immediate Concierge
            </h2>

            <a
              href="https://wa.me/2348007426376?text=Hello%20PHANEROS!%E2%84%A2%20I%20would%20like%20to%20make%20an%20enquiry."
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-lg border border-[#A37F3F]/40 bg-[#123524]/70 px-4 py-3.5 text-sm font-semibold text-white hover:bg-[#123524] transition-colors"
            >
              <span className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />
                <span>WhatsApp Concierge</span>
              </span>
              <span className="text-xs text-[#D4AF37]">Open Chat</span>
            </a>

            <a
              href="mailto:order@phaneros.com"
              className="flex items-center justify-between rounded-lg border border-white/15 bg-[#0E0F11] px-4 py-3.5 text-sm font-medium text-white hover:border-[#A37F3F] transition-colors"
            >
              <span className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[#A37F3F]" aria-hidden="true" />
                <span>order@phaneros.com</span>
              </span>
              <span className="text-xs text-white/60">Direct Email</span>
            </a>

            <div className="border-t border-white/10 pt-4 space-y-2 text-xs text-white/65">
              <p className="font-semibold text-white">Social Channels</p>
              <p>Instagram · @phanerosorder</p>
              <p>TikTok · @phanerosorder</p>
              <p>YouTube · PHANEROS!™ Official</p>
              <p>Facebook · The Phaneros Order</p>
            </div>
          </div>

          {/* Newsletter */}
          <form
            onSubmit={handleNewsletter}
            className="rounded-xl border border-white/10 bg-[#141716]/90 p-6 space-y-3"
          >
            <h2 className="font-display text-base font-bold text-white">
              Receive Release Dispatches
            </h2>
            <p className="text-xs text-white/65">
              Quiet alerts when new Genesis Manifest drops or Discoveries go live.
            </p>
            <div className="flex gap-2">
              <label htmlFor="newsletter-email" className="sr-only">
                Newsletter email
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={newsEmail}
                onChange={(e) => setNewsEmail(e.target.value)}
                placeholder="you@domain.com"
                className="flex-1 rounded-md border border-white/15 bg-[#0E0F11] px-3 py-2 text-xs text-white focus:border-[#A37F3F] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-md bg-[#A37F3F] px-4 py-2 text-xs font-semibold text-[#0E0F11] hover:bg-[#B8924C] cursor-pointer"
              >
                Join
              </button>
            </div>
            {newsStatus === 'saved' && (
              <p className="text-xs text-[#D4AF37]">Subscribed to Phaneros dispatches.</p>
            )}
            {newsStatus === 'error' && (
              <p className="text-xs text-[#E05A36]">Enter a valid email address.</p>
            )}
          </form>
        </div>

        {/* Enquiry Form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleEnquiry}
            className="rounded-xl border border-white/10 bg-[#141716]/90 p-6 sm:p-8 space-y-5"
          >
            <h2 className="font-display text-xl font-bold text-white">
              Send a Structured Enquiry
            </h2>

            {sent && (
              <div className="flex items-center gap-2 rounded-md border border-[#A37F3F]/40 bg-[#123524]/60 px-4 py-3 text-xs text-white">
                <CheckCircle2 className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
                <span>Your message has been logged with The Phaneros Order Ltd.</span>
              </div>
            )}

            {error && (
              <p role="alert" className="text-xs text-[#E05A36]">
                {error}
              </p>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="enq-name" className="block text-xs font-medium text-white/75 mb-1.5">
                  Your Name
                </label>
                <input
                  id="enq-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3.5 py-2.5 text-sm text-white focus:border-[#A37F3F] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="enq-email" className="block text-xs font-medium text-white/75 mb-1.5">
                  Email Address
                </label>
                <input
                  id="enq-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3.5 py-2.5 text-sm text-white focus:border-[#A37F3F] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="enq-phone" className="block text-xs font-medium text-white/75 mb-1.5">
                  Phone / WhatsApp (Optional)
                </label>
                <input
                  id="enq-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3.5 py-2.5 text-sm text-white focus:border-[#A37F3F] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="enq-type" className="block text-xs font-medium text-white/75 mb-1.5">
                  Department
                </label>
                <select
                  id="enq-type"
                  value={enquiryType}
                  onChange={(e) =>
                    setEnquiryType(
                      e.target.value as 'Business' | 'Collaboration' | 'Customer Support'
                    )
                  }
                  className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3.5 py-2.5 text-sm text-white focus:border-[#A37F3F] focus:outline-none"
                >
                  <option value="Business">Business &amp; Ventures</option>
                  <option value="Collaboration">Creative Collaboration</option>
                  <option value="Customer Support">Customer Support</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="enq-msg" className="block text-xs font-medium text-white/75 mb-1.5">
                Message
              </label>
              <textarea
                id="enq-msg"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-md border border-white/15 bg-[#0E0F11] px-3.5 py-2.5 text-sm text-white focus:border-[#A37F3F] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-2 rounded-md bg-[#A37F3F] px-6 py-3 text-sm font-semibold text-[#0E0F11] hover:bg-[#B8924C] cursor-pointer"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>{submitting ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
