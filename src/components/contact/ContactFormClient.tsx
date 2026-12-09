'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, MessageCircle, Bookmark, Send, CheckCircle2, Store } from 'lucide-react';
import { siteConfig } from '@/config/site';
import { StoreMapCard } from '@/components/contact/StoreMapCard';
import toast from 'react-hot-toast';

export function ContactFormClient() {
  const [form, setForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!form.full_name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setErrorMsg('Please fill out all required fields.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (form.message.trim().length < 10) {
      setErrorMsg('Please write at least 10 characters in your message.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not submit your inquiry.');
        toast.error(data.error || 'Submission failed');
        return;
      }
      setSubmitted(true);
      setForm({ full_name: '', email: '', phone: '', subject: '', message: '' });
      toast.success('Inquiry sent successfully');
    } catch {
      setErrorMsg('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
      {/* Left: Contact Info & Social Links */}
      <div className="lg:col-span-5 space-y-6">
        <div className="bg-white p-8 rounded-xl shadow-soft space-y-6">
          <h2 className="font-heading text-2xl text-charcoal">Connect With POWER CLOTHES</h2>
          <p className="text-sm text-primary-500 leading-relaxed">
            Questions about sizing, styling, orders, or collaborations? Reach out to our team using the form or contact channels below.
          </p>

          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <Mail size={18} className="text-rose mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-charcoal">Business Email</p>
                <a href={`mailto:${siteConfig.contact.email}`} className="text-primary-500 hover:text-rose transition-colors">
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone size={18} className="text-rose mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-charcoal">Phone &amp; WhatsApp Support</p>
                <a href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`} className="text-primary-500 hover:text-rose transition-colors">
                  {siteConfig.contact.phone}
                </a>
                <p className="text-xs text-primary-400 mt-0.5">{siteConfig.contact.supportHours}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin size={18} className="text-rose mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-medium text-charcoal">Store Location</p>
                <p className="text-primary-500">{siteConfig.contact.address}</p>
                <a
                  href={siteConfig.contact.googleBusinessProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-rose hover:underline mt-1"
                >
                  View Google Business Profile &rarr;
                </a>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-beige-200">
            <p className="text-xs uppercase tracking-wider text-primary-400 mb-3 font-medium">
              Follow Us On Social Media
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={siteConfig.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 bg-beige-50 hover:bg-rose hover:text-white rounded-lg text-xs font-medium transition-colors"
              >
                <Instagram size={15} /> Instagram
              </a>
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 bg-beige-50 hover:bg-rose hover:text-white rounded-lg text-xs font-medium transition-colors"
              >
                <Facebook size={15} /> Facebook
              </a>
              {siteConfig.social.pinterest && (
                <a
                  href={siteConfig.social.pinterest}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-3.5 py-2 bg-beige-50 hover:bg-rose hover:text-white rounded-lg text-xs font-medium transition-colors"
                >
                  <Bookmark size={15} /> Pinterest
                </a>
              )}
              <a
                href={siteConfig.social.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 bg-beige-50 hover:bg-rose hover:text-white rounded-lg text-xs font-medium transition-colors"
              >
                <MessageCircle size={15} /> WhatsApp
              </a>
              <a
                href={siteConfig.contact.googleBusinessProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 bg-beige-50 hover:bg-rose hover:text-white rounded-lg text-xs font-medium transition-colors"
              >
                <Store size={15} /> Google Profile
              </a>
            </div>
          </div>
        </div>

        {/* Interactive Store Location Google Map */}
        <StoreMapCard compact />
      </div>

      {/* Right: Contact Form */}
      <div className="lg:col-span-7 bg-white p-8 md:p-10 rounded-xl shadow-soft">
        <h2 className="font-heading text-2xl text-charcoal mb-2">Send Us a Message</h2>
        <p className="text-sm text-primary-500 mb-6">
          Fill out the form below and our customer care team will respond promptly.
        </p>

        {submitted && (
          <div className="mb-6 bg-emerald-50 border border-emerald-200 text-emerald-800 p-4 rounded-lg flex items-start gap-3 text-sm">
            <CheckCircle2 size={18} className="mt-0.5 flex-shrink-0" />
            <div>
              <strong>Message received!</strong> Thank you for contacting POWER CLOTHES. We have logged your inquiry and will reply shortly.
            </div>
          </div>
        )}

        {errorMsg && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg text-sm">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs uppercase tracking-wider font-medium text-charcoal block mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={form.full_name}
                onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                placeholder="Your full name"
                className="input-field"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider font-medium text-charcoal block mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="you@example.com"
                className="input-field"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs uppercase tracking-wider font-medium text-charcoal block mb-1.5">
                Phone Number
              </label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="+91 XXXXX XXXXX"
                className="input-field"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider font-medium text-charcoal block mb-1.5">
                Subject *
              </label>
              <input
                type="text"
                required
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Order inquiry, sizing help, collaboration..."
                className="input-field"
              />
            </div>
          </div>

          <div>
            <label className="text-xs uppercase tracking-wider font-medium text-charcoal block mb-1.5">
              Message *
            </label>
            <textarea
              rows={5}
              required
              minLength={10}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Write your message here..."
              className="input-field"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="btn-primary gap-2 py-3.5 disabled:opacity-60"
          >
            <Send size={15} /> {submitting ? 'Sending Message...' : 'Send Message'}
          </button>
        </form>
      </div>
    </div>
  );
}
