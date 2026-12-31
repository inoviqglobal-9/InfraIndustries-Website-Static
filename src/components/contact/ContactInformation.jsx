import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Linkedin,
  Instagram,
  Facebook,
  Youtube,
  Globe,
  Info,
} from 'lucide-react';
import { companyConfig, getConfiguredSocials, isValidConfiguredValue } from '../../config/company';

const socialIconMap = {
  linkedin: Linkedin,
  instagram: Instagram,
  facebook: Facebook,
  youtube: Youtube,
  x: Globe,
};

export default function ContactInformation() {
  const socials = getConfiguredSocials();

  const items = [
    {
      icon: Phone,
      label: 'Mobile Number',
      value: isValidConfiguredValue(companyConfig.phone)
        ? companyConfig.phone
        : companyConfig.phoneDisplay,
      href: isValidConfiguredValue(companyConfig.phone)
        ? `tel:${companyConfig.phone.replace(/\s+/g, '')}`
        : null,
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: isValidConfiguredValue(companyConfig.whatsappNumber)
        ? companyConfig.whatsappNumber
        : companyConfig.whatsappDisplay,
      href: null,
    },
    {
      icon: Mail,
      label: 'Email Address',
      value: isValidConfiguredValue(companyConfig.email)
        ? companyConfig.email
        : companyConfig.emailDisplay,
      href: isValidConfiguredValue(companyConfig.email)
        ? `mailto:${companyConfig.email}`
        : null,
    },
    {
      icon: MapPin,
      label: 'Office Address',
      value: isValidConfiguredValue(companyConfig.address)
        ? companyConfig.address
        : companyConfig.addressDisplay,
      href: null,
    },
    {
      icon: Clock,
      label: 'Business Hours',
      value: companyConfig.businessHours,
      href: null,
    },
  ];

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0B1424] p-8 text-white shadow-xl lg:p-10">
      <div>
        <div className="flex items-center gap-3">
          <span className="h-[2px] w-10 bg-[#F97316]" />
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316]">
            Get in Touch
          </span>
        </div>

        <h2 className="mt-4 font-heading text-2xl font-bold text-white sm:text-3xl">
          Direct Contact Details
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
          Reach out to {companyConfig.name} for infrastructure consultations, tender discussions,
          or project enquiries.
        </p>

        <div className="mt-8 space-y-6">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#F97316]/30 bg-[#F97316]/10 text-[#F97316]">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
                    {item.label}
                  </p>
                  {item.href ? (
                    <a
                      href={item.href}
                      className="mt-1 block text-sm font-medium text-white transition hover:text-[#F97316]"
                    >
                      {item.value}
                    </a>
                  ) : (
                    <p className="mt-1 text-sm font-medium text-white/90">{item.value}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {socials.length > 0 && (
          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8]">
              Connect With Us
            </p>
            <div className="mt-3 flex items-center gap-3">
              {socials.map(({ platform, url }) => {
                const Icon = socialIconMap[platform] || Globe;
                return (
                  <a
                    key={platform}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow on ${platform}`}
                    className="flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-white/5 text-white/80 transition hover:border-[#F97316] hover:text-[#F97316]"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Config note */}
      <div className="mt-10 flex items-start gap-3 rounded-lg border border-white/10 bg-[#132038] p-4 text-xs leading-relaxed text-[#94A3B8]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
        <p>
  Connect with Kirti Industries for premium-quality products and reliable infrastructure solutions.
  Get expert guidance, detailed product information, and customized quotations for your project requirements.
  Our dedicated team is committed to providing exceptional service and long-term customer satisfaction.
</p>
      </div>
    </div>
  );
}
