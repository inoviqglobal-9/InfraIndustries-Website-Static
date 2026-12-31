import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import { MessageCircle, AlertCircle, CheckCircle2, Copy, Check } from 'lucide-react';
import { buildEnquiryMessage } from '../../utils/whatsapp';

const WHATSAPP_NUMBER = '917618359846';
const isWhatsAppConfigured = () => /^[1-9]\d{6,14}$/.test(WHATSAPP_NUMBER);

const categoryOptions = [
  'Bridges',
  'Roads & Highways',
  'Buildings',
  'Tunnels',
  'Industrial',
  'Other Enquiry',
];

const LEGACY_CATEGORY_MAP = {
  'Bridges & Flyovers': 'Bridges',
  Dams: 'Other Enquiry',
};

export default function ContactForm() {
  const [searchParams] = useSearchParams();
  const rawCategory = searchParams.get('category') || searchParams.get('service') || '';
  const mappedCategory = LEGACY_CATEGORY_MAP[rawCategory] || rawCategory;
  const matchedCategory = categoryOptions.includes(mappedCategory) ? mappedCategory : '';
  const prefilledProduct = searchParams.get('product') || '';

  const [submissionState, setSubmissionState] = useState(null);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      fullName: '',
      mobile: '',
      email: '',
      companyName: '',
      service: matchedCategory,
      location: '',
      message: prefilledProduct
        ? `I am interested in "${prefilledProduct}" under ${
            matchedCategory || 'your Factors catalogue'
          }. Please share specifications, availability, pricing, and quotation details.`
        : '',
      consent: false,
    },
  });

  useEffect(() => {
    if (matchedCategory) {
      setValue('service', matchedCategory);
    }
    if (prefilledProduct) {
      setValue(
        'message',
        `I am interested in "${prefilledProduct}" under ${
          matchedCategory || 'your Factors catalogue'
        }. Please share specifications, availability, pricing, and quotation details.`
      );
    }
  }, [matchedCategory, prefilledProduct, setValue]);

  const onSubmit = (data) => {
    const message = buildEnquiryMessage(data);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');

    setSubmissionState({
      configured: true,
      message,
      url,
    });
  };

  const handleCopy = async () => {
    if (!submissionState?.message) return;
    try {
      await navigator.clipboard.writeText(submissionState.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const inputBase =
    'mt-1.5 w-full rounded-lg border bg-white px-4 py-3 text-sm text-[#0B1424] placeholder:text-[#94A3B8] transition focus:outline-none focus:ring-2 focus:ring-[#F97316]/30';
  const okBorder = 'border-[#CBD5E1] focus:border-[#F97316]';
  const errBorder = 'border-red-500 focus:border-red-500';

  return (
    <div
      id="enquiry-form"
      className="scroll-mt-24 rounded-2xl border border-[#CBD5E1]/80 bg-white p-8 text-[#0B1424] shadow-xl lg:p-10"
    >
      <div className="flex items-center gap-3">
        <span className="h-[2px] w-10 bg-[#F97316]" />
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F97316]">
          Project Enquiry
        </span>
      </div>
      <h2 className="mt-4 font-heading text-2xl font-bold text-[#0B1424] sm:text-3xl">
        Request a Quote via WhatsApp
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
  Fill out the enquiry form below to connect directly with the owner of
  Kirti Industries via WhatsApp. Discuss your requirements, explore our
  products, request a quotation, and receive personalized assistance
  for your business and infrastructure needs.
</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          {/* Full Name */}
          <div>
            <label htmlFor="fullName" className="block text-xs font-semibold text-[#0B1424]">
              Full Name <span className="text-[#F97316]">*</span>
            </label>
            <input
              id="fullName"
              type="text"
              placeholder="Enter your full name"
              {...register('fullName', {
                required: 'Full name is required.',
                minLength: { value: 2, message: 'Please enter at least 2 characters.' },
              })}
              className={`${inputBase} ${errors.fullName ? errBorder : okBorder}`}
            />
            {errors.fullName && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.fullName.message}
              </p>
            )}
          </div>

          {/* Mobile Number */}
          <div>
            <label htmlFor="mobile" className="block text-xs font-semibold text-[#0B1424]">
              Mobile Number <span className="text-[#F97316]">*</span>
            </label>
            <input
              id="mobile"
              type="tel"
              placeholder="+91 98765 43210"
              {...register('mobile', {
                required: 'Mobile number is required.',
                validate: (val) => {
                  const digits = val.replace(/\D/g, '');
                  return (
                    (digits.length >= 7 && digits.length <= 15) ||
                    'Please enter a valid phone number (7â€“15 digits).'
                  );
                },
              })}
              className={`${inputBase} ${errors.mobile ? errBorder : okBorder}`}
            />
            {errors.mobile && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.mobile.message}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {/* Email Address (optional) */}
          <div>
            <label htmlFor="email" className="block text-xs font-semibold text-[#0B1424]">
              Email Address <span className="font-normal text-[#94A3B8]">(optional)</span>
            </label>
            <input
              id="email"
              type="email"
              placeholder="name@company.com"
              {...register('email', {
                validate: (val) => {
                  if (!val || val.trim() === '') return true;
                  return (
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()) ||
                    'Please enter a valid email address.'
                  );
                },
              })}
              className={`${inputBase} ${errors.email ? errBorder : okBorder}`}
            />
            {errors.email && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Company Name (optional) */}
          <div>
            <label htmlFor="companyName" className="block text-xs font-semibold text-[#0B1424]">
              Company Name <span className="font-normal text-[#94A3B8]">(optional)</span>
            </label>
            <input
              id="companyName"
              type="text"
              placeholder="Organization or firm"
              {...register('companyName')}
              className={`${inputBase} ${okBorder}`}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {/* Select Factor Category */}
          <div>
            <label htmlFor="service" className="block text-xs font-semibold text-[#0B1424]">
              Select Factor Category <span className="text-[#F97316]">*</span>
            </label>
            <select
              id="service"
              {...register('service', {
                required: 'Please select a factor category.',
              })}
              className={`${inputBase} ${errors.service ? errBorder : okBorder}`}
            >
              <option value="">Choose a category...</option>
              {categoryOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
            {errors.service && (
              <p role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.service.message}
              </p>
            )}
          </div>

          {/* Project Location (optional) */}
          <div>
            <label htmlFor="location" className="block text-xs font-semibold text-[#0B1424]">
              Project Location <span className="font-normal text-[#94A3B8]">(optional)</span>
            </label>
            <input
              id="location"
              type="text"
              placeholder="City, State or Region"
              {...register('location')}
              className={`${inputBase} ${okBorder}`}
            />
          </div>
        </div>

        {/* Project Details */}
        <div>
          <label htmlFor="message" className="block text-xs font-semibold text-[#0B1424]">
            Project Details <span className="text-[#F97316]">*</span>
          </label>
          <textarea
            id="message"
            rows={4}
            placeholder="Briefly describe your project scope, approximate timeline, or questions..."
            {...register('message', {
              required: 'Please provide brief project details.',
              minLength: { value: 10, message: 'Please enter at least 10 characters.' },
            })}
            className={`${inputBase} ${errors.message ? errBorder : okBorder}`}
          />
          {errors.message && (
            <p role="alert" className="mt-1 text-xs font-medium text-red-600">
              {errors.message.message}
            </p>
          )}
        </div>

        {/* Consent Checkbox */}
        <div>
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              {...register('consent', {
                required: 'Please confirm your consent to proceed to WhatsApp.',
              })}
              className="mt-1 h-4 w-4 rounded border-[#CBD5E1] text-[#F97316] focus:ring-[#F97316]"
            />
            <span className="text-xs leading-relaxed text-[#475569]">
              I understand that clicking submit formats my enquiry into a pre-filled WhatsApp
              message and does not store my details on this website.{' '}
              <span className="text-[#F97316]">*</span>
            </span>
          </label>
          {errors.consent && (
            <p role="alert" className="mt-1 text-xs font-medium text-red-600">
              {errors.consent.message}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#22C55E] px-6 py-4 text-sm font-bold text-white shadow-md transition hover:bg-[#16A34A]"
        >
          <MessageCircle className="h-5 w-5" />
          <span>Send Enquiry on WhatsApp</span>
        </button>

        {!isWhatsAppConfigured() && (
          <p className="text-center text-xs text-[#64748B]">
            Note: WhatsApp number is not yet configured in{' '}
            <code className="rounded bg-[#F1F5F9] px-1 text-[#0B1424]">src/config/company.js</code>
            . Submitting will preview your formatted message instead of redirecting.
          </p>
        )}
      </form>

      {/* Post-submit feedback */}
      {submissionState && (
        <div
          role="status"
          className={`mt-6 rounded-xl border p-5 ${
            submissionState.configured
              ? 'border-[#22C55E]/40 bg-[#F0FDF4]'
              : 'border-[#F97316]/40 bg-[#FFF7ED]'
          }`}
        >
          <div className="flex items-start gap-3">
            {submissionState.configured ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#16A34A]" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#EA580C]" />
            )}
            <div className="flex-1">
              <p
                className={`text-sm font-bold ${
                  submissionState.configured ? 'text-[#15803D]' : 'text-[#C2410C]'
                }`}
              >
                {submissionState.configured
                  ? 'Your enquiry is ready. Please send the message in WhatsApp.'
                  : 'WhatsApp number not configured â€” previewing your formatted enquiry'}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                {submissionState.configured
                  ? 'Open WhatsApp using the button below if a new tab did not open. Press Send inside WhatsApp to complete your enquiry.'
                  : 'Configure companyConfig.whatsappNumber in src/config/company.js with your international country-code number to enable direct WhatsApp redirection.'}
              </p>

              <pre className="mt-3 max-h-56 overflow-auto whitespace-pre-wrap rounded-lg border border-[#CBD5E1] bg-white p-3 font-mono text-xs text-[#1E293B]">
                {submissionState.message}
              </pre>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-semibold text-[#0B1424] transition hover:bg-[#F1F5F9]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#16A34A]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Enquiry Message</span>
                    </>
                  )}
                </button>
                {submissionState.url && (
                  <a
                    href={submissionState.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#22C55E] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#16A34A]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Open WhatsApp Again</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}