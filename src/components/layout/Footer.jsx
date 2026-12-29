import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
  Clock,
  ArrowUpRight,
  Linkedin,
  Instagram,
  Facebook,
  Youtube,
  Globe,
} from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { companyConfig, getConfiguredSocials, isValidConfiguredValue } from '../../config/company';
import { factorsData } from '../../data/factors';
import { buildGeneralWhatsAppMessage, openWhatsAppWithMessage } from '../../utils/whatsapp';

const socialIconMap = {
  linkedin: Linkedin,
  instagram: Instagram,
  facebook: Facebook,
  youtube: Youtube,
  x: Globe,
};

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const socials = getConfiguredSocials();

  const handleWhatsApp = () => {
    const result = openWhatsAppWithMessage(buildGeneralWhatsAppMessage());
    if (!result.ok) {
      window.location.href = '/contact#enquiry-form';
    }
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#070E1A] text-white">
      <div className="bg-arch-grid bg-grid">
        <div className="mx-auto max-w-7xl px-4 pb-12 pt-16 sm:px-6 lg:px-8 lg:pt-20">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12">
            {/* Brand column */}
            <div className="lg:col-span-4">
              <Link to="/" className="inline-block">
                <BrandLogo />
              </Link>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
                {companyConfig.description}
              </p>

              <button
                type="button"
                onClick={handleWhatsApp}
                className="mt-6 inline-flex items-center gap-2 rounded-md border border-[#22C55E]/40 bg-[#22C55E]/10 px-4 py-2.5 text-sm font-medium text-[#4ADE80] transition hover:bg-[#22C55E] hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Enquire on WhatsApp</span>
              </button>

              {socials.length > 0 && (
                <div className="mt-6 flex items-center gap-3">
                  {socials.map(({ platform, url }) => {
                    const Icon = socialIconMap[platform] || Globe;
                    return (
                      <a
                        key={platform}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Follow us on ${platform}`}
                        className="flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-white/5 text-[#94A3B8] transition hover:border-[#F97316] hover:text-[#F97316]"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#F97316]">
                Quick Links
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-[#94A3B8]">
                {[
                  { label: 'Home', to: '/' },
                  { label: 'About Us', to: '/about' },
                  { label: 'Factors', to: '/factors' },
                  { label: 'Projects', to: '/projects' },
                  { label: 'Contact Us', to: '/contact' },
                  { label: 'Privacy Policy', to: '/privacy-policy' },
                ].map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="inline-flex items-center gap-1.5 transition hover:text-white"
                    >
                      <span className="h-1 w-1 rounded-full bg-[#F97316]/60" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Our Factors */}
            <div className="lg:col-span-3">
              <h3 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#F97316]">
                Our Factors
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-[#94A3B8]">
                {factorsData.map((factor) => (
                  <li key={factor.id}>
                    <Link
                      to={`/factors/${factor.slug}`}
                      className="group inline-flex items-center gap-2 transition hover:text-white"
                    >
                      <span className="font-heading text-[11px] font-semibold text-[#F97316]">
                        {factor.number}
                      </span>
                      <span>{factor.title}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact info */}
            <div className="lg:col-span-3">
              <h3 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#F97316]">
                Contact Information
              </h3>
              <ul className="mt-5 space-y-4 text-sm text-[#94A3B8]">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                  <span>
                    {isValidConfiguredValue(companyConfig.address)
                      ? companyConfig.address
                      : companyConfig.addressDisplay}
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                  {isValidConfiguredValue(companyConfig.phone) ? (
                    <a
                      href={`tel:${companyConfig.phone.replace(/\s+/g, '')}`}
                      className="transition hover:text-white"
                    >
                      {companyConfig.phone}
                    </a>
                  ) : (
                    <span>{companyConfig.phoneDisplay}</span>
                  )}
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                  {isValidConfiguredValue(companyConfig.email) ? (
                    <a
                      href={`mailto:${companyConfig.email}`}
                      className="transition hover:text-white"
                    >
                      {companyConfig.email}
                    </a>
                  ) : (
                    <span>{companyConfig.emailDisplay}</span>
                  )}
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                  <span>{companyConfig.businessHours}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#94A3B8] sm:flex-row">
            <p>
  &copy; {currentYear} Kirti Industries. All Rights Reserved.
  {' | '}
  Designed & Developed by{' '}
  <a
    href="https://inoviqglobal.in"
    target="_blank"
    rel="noopener noreferrer"
    className="font-semibold text-[#F97316] transition hover:text-white"
  >
    Inoviq Global Pvt. Ltd.
  </a>
</p>
            <div className="flex items-center gap-6">
              <Link to="/privacy-policy" className="transition hover:text-white">
                Privacy Policy
              </Link>
              <Link to="/contact" className="transition hover:text-white">
                Get a Quote
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
