import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  ChevronRight,
  Clock,
  Globe,
  HelpCircle,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Truck,
  Wrench,
} from 'lucide-react';
import { MainLayout } from '../../components/layout/MainLayout';
import { COMPANY_INFO, FAQ_ITEMS, SUPPORT_SECTIONS } from '../../data/company';
import { PrimaryButton } from '../../components/common/Buttons';

export const AboutPage: React.FC = () => {
  return (
    <MainLayout title="About Us" showBack>
      <div className="space-y-4 px-3.5 pt-3">
        <div className="overflow-hidden rounded-2xl border border-[#E7E7E7] bg-white">
          <img
            src="/assets/banners/hero-1.jpg"
            alt="Kirban Performance"
            className="aspect-[16/9] w-full object-cover"
          />
          <div className="p-4 space-y-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#C9232D]">
              Company Heritage
            </span>
            <h1 className="text-xl font-extrabold text-[#202124]">
              {COMPANY_INFO.tagline}
            </h1>
            {COMPANY_INFO.heritageSummary.map((p, idx) => (
              <p key={idx} className="text-sm leading-relaxed text-[#707070]">
                {p}
              </p>
            ))}
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email.includes('@') || !message) return;
    setSubmitted(true);
  };

  return (
    <MainLayout title="Contact Us" showBack>
      <div className="space-y-4 px-3.5 pt-3">
        <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4 space-y-3 text-xs">
          <h2 className="text-base font-bold text-[#202124]">
            Kirban Performance
          </h2>
          <div className="flex items-start gap-2.5 text-[#707070]">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9232D]" />
            <span>{COMPANY_INFO.address.full}</span>
          </div>
          <div className="flex items-center gap-2.5 text-[#707070]">
            <Phone className="h-4 w-4 shrink-0 text-[#C9232D]" />
            <a
              href={`tel:${COMPANY_INFO.phone}`}
              className="font-semibold text-[#202124]"
            >
              {COMPANY_INFO.phone}
            </a>
          </div>
          <div className="flex items-center gap-2.5 text-[#707070]">
            <Mail className="h-4 w-4 shrink-0 text-[#C9232D]" />
            <span>{COMPANY_INFO.email}</span>
          </div>
          <div className="flex items-center gap-2.5 text-[#707070]">
            <Clock className="h-4 w-4 shrink-0 text-[#C9232D]" />
            <span>{COMPANY_INFO.hours}</span>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4">
          <h2 className="text-base font-bold text-[#202124]">Send a Message</h2>
          {submitted ? (
            <p className="mt-3 rounded-xl bg-[#27834A]/10 p-3 text-xs font-medium text-[#27834A]">
              Demo inquiry recorded. To reach Kirban Performance directly, please call {COMPANY_INFO.phone}.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="mt-3 space-y-3">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Full Name *"
                className="h-11 w-full rounded-xl border border-[#E7E7E7] px-3 text-sm focus:border-[#C9232D] focus:outline-none"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address *"
                className="h-11 w-full rounded-xl border border-[#E7E7E7] px-3 text-sm focus:border-[#C9232D] focus:outline-none"
              />
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Part number, vehicle year/model, or shipping question... *"
                className="w-full rounded-xl border border-[#E7E7E7] p-3 text-sm focus:border-[#C9232D] focus:outline-none"
              />
              <PrimaryButton fullWidth type="submit">
                Submit Inquiry
              </PrimaryButton>
            </form>
          )}
        </div>
      </div>
    </MainLayout>
  );
};

export const SupportHubPage: React.FC = () => {
  const links = [
    { label: 'Shipping & Delivery', to: '/support/shipping', icon: Truck },
    { label: 'Warranty & Returns', to: '/support/returns', icon: ShieldCheck },
    { label: 'Instructions & Technical Support', to: '/support/technical', icon: Wrench },
    { label: 'International Sales & Services', to: '/support/international', icon: Globe },
    { label: 'Frequently Asked Questions', to: '/faq', icon: HelpCircle },
  ];

  return (
    <MainLayout title="Customer Support" showBack>
      <div className="space-y-4 px-3.5 pt-3">
        <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4 space-y-2.5">
          <h2 className="text-base font-bold text-[#202124]">
            {SUPPORT_SECTIONS.customerService.title}
          </h2>
          {SUPPORT_SECTIONS.customerService.paragraphs.map((p, i) => (
            <p key={i} className="text-xs leading-relaxed text-[#707070]">
              {p}
            </p>
          ))}
        </div>

        <div className="rounded-2xl border border-[#E7E7E7] bg-white divide-y divide-[#E7E7E7]">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.to}
                to={item.to}
                className="flex items-center justify-between px-4 py-3.5 text-sm font-medium text-[#202124] hover:bg-[#F8F8F8]"
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4 text-[#C9232D]" />
                  {item.label}
                </span>
                <ChevronRight className="h-4 w-4 text-[#707070]" />
              </Link>
            );
          })}
        </div>
      </div>
    </MainLayout>
  );
};

export const SupportDetailPage: React.FC<{
  section: keyof typeof SUPPORT_SECTIONS;
}> = ({ section }) => {
  const data = SUPPORT_SECTIONS[section];
  return (
    <MainLayout title={data.title} showBack>
      <div className="px-3.5 pt-3">
        <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4 space-y-3">
          <h1 className="text-lg font-extrabold text-[#202124]">
            {data.title}
          </h1>
          {data.paragraphs.map((p, idx) => (
            <p key={idx} className="text-sm leading-relaxed text-[#707070]">
              {p}
            </p>
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export const FaqPage: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <MainLayout title="FAQ" showBack>
      <div className="space-y-2.5 px-3.5 pt-3 pb-6">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.q}
              className="rounded-2xl border border-[#E7E7E7] bg-white transition-colors"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-3 p-4 text-left"
              >
                <h2 className="text-sm font-bold text-[#202124]">{item.q}</h2>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#707070] transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#C9232D]' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-[#E7E7E7] px-4 pb-4 pt-2.5">
                  <p className="text-xs leading-relaxed text-[#707070]">
                    {item.a}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </MainLayout>
  );
};

export const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <MainLayout title="Page Not Found" showBack>
      <div className="px-4 pt-10 text-center">
        <p className="text-4xl font-extrabold text-[#C9232D]">404</p>
        <h1 className="mt-2 text-lg font-bold text-[#202124]">
          Screen Not Found
        </h1>
        <p className="mt-1 text-xs text-[#707070]">
          The requested page does not exist in this application.
        </p>
        <PrimaryButton className="mt-5" onClick={() => navigate('/')}>
          Return Home
        </PrimaryButton>
      </div>
    </MainLayout>
  );
};
