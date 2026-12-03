import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';
import { HospitalStoreMark } from './Navbar';

interface FinalCtaAndModalProps {
  contactOpen: boolean;
  onOpenContact: () => void;
  onCloseContact: () => void;
}

export function FinalCtaAndModal({
  contactOpen,
  onOpenContact,
  onCloseContact,
}: FinalCtaAndModalProps) {
  const [name, setName] = useState('');
  const [org, setOrg] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please provide your name and a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setOrg('');
    setEmail('');
    setMessage('');
    setError('');
    onCloseContact();
  };

  return (
    <>
      {/* SECTION 15 — FINAL BRAND STATEMENT & CTA */}
      <section className="relative overflow-hidden bg-[#4651A7] text-white py-24 lg:py-32">
        {/* Interconnected Healthcare Ecosystem Backdrop Illustration */}
        <svg
          viewBox="0 0 1200 420"
          className="pointer-events-none absolute inset-0 w-full h-full object-cover opacity-30"
          aria-hidden="true"
        >
          <path d="M-40 300 Q 260 120 600 220 T 1240 160" fill="none" stroke="#FCC418" strokeWidth="2" />
          <path d="M-40 160 Q 340 310 640 180 T 1240 290" fill="none" stroke="#20B9C9" strokeWidth="1.6" />
          <circle cx="240" cy="186" r="8" fill="#D73A3A" />
          <circle cx="600" cy="220" r="14" fill="none" stroke="#FCC418" strokeWidth="2" />
          <circle cx="960" cy="190" r="8" fill="#20B9C9" />
        </svg>

        <div className="relative max-w-[1000px] mx-auto px-5 sm:px-8 text-center space-y-8">
          <div className="space-y-4">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#FCC418]">
              HospitalStore Ecosystem
            </p>
            <h2 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.12]">
              Better Healthcare Infrastructure Begins with Better Connections.
            </h2>
            <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl mx-auto">
              From medical equipment to technology, expertise and operational support, HospitalStore is building a more connected way to equip and manage healthcare.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="https://www.hospitalstore.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-bold text-[#092D55] bg-[#FCC418] hover:bg-white rounded-xl transition-colors whitespace-nowrap shrink-0 shadow-sm"
            >
              <span>Explore HospitalStore</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex items-center gap-2 px-7 py-3.5 text-sm font-semibold text-white border border-white/35 hover:bg-white/12 rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Get in Touch</span>
            </button>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="bg-[#061F3B] text-white/75 border-t border-white/10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <HospitalStoreMark className="w-6 h-6 text-white" />
            <div>
              <p className="font-display text-sm font-bold text-white">HospitalStore</p>
              <p className="text-xs text-white/55">Medsun Biomedical Technologies Pvt. Ltd. · Since 2015</p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-6 text-xs text-white/70" aria-label="Footer navigation">
            <a href="#journey" className="hover:text-white transition-colors">Journey</a>
            <a href="#glance" className="hover:text-white transition-colors">Impact</a>
            <a href="#ecosystem" className="hover:text-white transition-colors">Ecosystem</a>
            <a href="#leadership" className="hover:text-white transition-colors">Leadership</a>
            <a href="#events" className="hover:text-white transition-colors">Events</a>
            <a href="#locations" className="hover:text-white transition-colors">Locations</a>
          </nav>

          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} HospitalStore.com
          </p>
        </div>
      </footer>

      {/* Validated Contact Modal */}
      {contactOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#092D55]/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-modal-title"
          onClick={resetAndClose}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <h3 id="contact-modal-title" className="font-display text-xl font-bold text-[#092D55]">
                  Connect with HospitalStore
                </h3>
                <p className="text-sm text-[#182B3A]/70">
                  Share your hospital procurement, equipment, or technology requirement.
                </p>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                className="w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center text-[#092D55] cursor-pointer"
                aria-label="Close contact dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {submitted ? (
              <div className="rounded-xl bg-[#EAF5FC] border border-[#20B9C9]/40 p-6 text-center space-y-3">
                <CheckCircle2 className="w-9 h-9 text-[#20A99A] mx-auto" />
                <h4 className="font-display text-lg font-bold text-[#092D55]">Inquiry Recorded</h4>
                <p className="text-sm text-[#182B3A]/80">
                  Thank you, {name}. You can also reach our Delhi office directly at{' '}
                  <a href="tel:+919871508509" className="font-semibold text-[#1264A3] underline">
                    +91-98715-08509
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-2 px-5 py-2.5 text-xs font-semibold text-white bg-[#092D55] rounded-lg hover:bg-[#1264A3] cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-[#092D55]">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Dr. / Name"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-2 focus:outline-[#1264A3]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="contact-org" className="block text-xs font-semibold text-[#092D55]">
                      Hospital / Organization
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={org}
                      onChange={(e) => setOrg(e.target.value)}
                      placeholder="Institution name"
                      className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-2 focus:outline-[#1264A3]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#092D55]">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@hospital.org"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-2 focus:outline-[#1264A3]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-msg" className="block text-xs font-semibold text-[#092D55]">
                    Requirement Summary
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Equipment sourcing, project support, biomedical services, or digital solutions..."
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-2 focus:outline-[#1264A3]"
                  />
                </div>

                {error && <p className="text-xs font-medium text-red-700">{error}</p>}

                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="px-4 py-2.5 text-xs font-semibold text-[#182B3A]/75 hover:text-[#092D55] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-xs font-semibold text-white bg-[#092D55] hover:bg-[#1264A3] rounded-lg transition-colors cursor-pointer"
                  >
                    Send Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
