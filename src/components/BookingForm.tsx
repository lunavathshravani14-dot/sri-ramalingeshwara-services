import React, { useState, useEffect, useMemo } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  MessageCircle,
  ExternalLink,
} from 'lucide-react';
import { PLUMBING_SERVICES } from '../data/plumbingServices';
import { ELECTRICAL_SERVICES } from '../data/electricalServices';
import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/business';

interface BookingFormProps {
  initialCategory?: 'Plumbing' | 'Electrical';
  initialService?: string;
}

interface FormErrors {
  customerName?: string;
  mobileNumber?: string;
  serviceCategory?: string;
  specificService?: string;
  fullAddress?: string;
  preferredDate?: string;
  preferredTime?: string;
  problemDescription?: string;
}

const TIME_SLOTS = [
  'Morning (08:00 AM - 11:00 AM)',
  'Midday (11:00 AM - 02:00 PM)',
  'Afternoon (02:00 PM - 05:00 PM)',
  'Evening (05:00 PM - 08:00 PM)',
];

export const BookingForm: React.FC<BookingFormProps> = ({
  initialCategory = 'Plumbing',
  initialService = '',
}) => {
  const todayStr = new Date().toISOString().split('T')[0];

  const [customerName, setCustomerName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [serviceCategory, setServiceCategory] = useState<'Plumbing' | 'Electrical'>(
    initialCategory
  );
  const [specificService, setSpecificService] = useState(initialService);
  const [fullAddress, setFullAddress] = useState('');
  const [preferredDate, setPreferredDate] = useState(todayStr);
  const [preferredTime, setPreferredTime] = useState(TIME_SLOTS[0]);
  const [problemDescription, setProblemDescription] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [formattedMessage, setFormattedMessage] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const availableServices = useMemo(() => {
    return serviceCategory === 'Plumbing'
      ? PLUMBING_SERVICES.map((s) => s.name)
      : ELECTRICAL_SERVICES.map((s) => s.name);
  }, [serviceCategory]);

  // Sync if props change (e.g., clicking "Book This Service" on another page)
  useEffect(() => {
    if (initialCategory) {
      setServiceCategory(initialCategory);
    }
  }, [initialCategory]);

  useEffect(() => {
    if (initialService && availableServices.includes(initialService)) {
      setSpecificService(initialService);
    } else if (!availableServices.includes(specificService)) {
      setSpecificService(availableServices[0] || '');
    }
  }, [initialService, availableServices]);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    const cleanPhone = mobileNumber.replace(/[\s\-+()]/g, '');
    const normalizedTenDigit = cleanPhone.startsWith('91') && cleanPhone.length === 12
      ? cleanPhone.slice(2)
      : cleanPhone;

    if (!customerName.trim() || customerName.trim().length < 2) {
      newErrors.customerName = 'Please enter your full name.';
    }

    if (!/^[6-9]\d{9}$/.test(normalizedTenDigit)) {
      newErrors.mobileNumber = 'Please enter a valid 10-digit Indian mobile number.';
    }

    if (!serviceCategory) {
      newErrors.serviceCategory = 'Please select a service category.';
    }

    if (!specificService) {
      newErrors.specificService = 'Please select the specific service required.';
    }

    if (!fullAddress.trim() || fullAddress.trim().length < 8) {
      newErrors.fullAddress = 'Please enter your complete street/colony address in Hyderabad.';
    }

    if (!preferredDate) {
      newErrors.preferredDate = 'Please select a preferred date.';
    }

    if (!preferredTime) {
      newErrors.preferredTime = 'Please select a preferred time slot.';
    }

    if (!problemDescription.trim() || problemDescription.trim().length < 5) {
      newErrors.problemDescription = 'Please briefly describe the plumbing or electrical issue.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const buildBookingMessage = () => {
    return [
      'Hello Sri Ramalingeshwara Plumbing & Electric Services!',
      '',
      'I would like to book a service.',
      '',
      `Customer Name: ${customerName.trim()}`,
      '',
      `Mobile Number: ${mobileNumber.trim()}`,
      '',
      `Service Category: ${serviceCategory}`,
      '',
      `Required Service: ${specificService}`,
      '',
      `Address: ${fullAddress.trim()}`,
      '',
      `Preferred Date: ${preferredDate}`,
      '',
      `Preferred Time: ${preferredTime}`,
      '',
      `Problem Description: ${problemDescription.trim()}`,
      '',
      'Please contact me regarding the appointment.',
      '',
      'Thank you.',
    ].join('\n');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const message = buildBookingMessage();
    const waUrl = buildWhatsAppUrl(message);
    setFormattedMessage(message);
    setSubmittedUrl(waUrl);

    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyMessage = async () => {
    if (!formattedMessage) return;
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard fallback ignored cleanly
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-lg p-6 sm:p-10">
      <div className="mb-8">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F36B21]/10 text-[#F36B21] text-xs font-bold uppercase tracking-wider mb-3">
          <CalendarCheck className="w-3.5 h-3.5" />
          WhatsApp Appointment Request
        </span>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-[#071D62]">
          Book Your Plumbing or Electrical Service
        </h3>
        <p className="mt-2 text-sm text-slate-600">
          Complete the details below. Submitting opens WhatsApp with your pre-filled
          booking request addressed to <strong>{BUSINESS_INFO.contactPerson}</strong> (
          {BUSINESS_INFO.whatsappNumber}).
        </p>
      </div>

      {submittedUrl && (
        <div
          role="status"
          className="mb-8 p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            <div className="space-y-2 flex-1">
              <h4 className="font-bold text-base">
                WhatsApp Opened — Please Press &ldquo;Send&rdquo; in WhatsApp
              </h4>
              <p className="text-sm text-emerald-900 leading-relaxed">
                Your booking message has been prepared and opened in WhatsApp. Please tap{' '}
                <strong>Send</strong> inside WhatsApp to deliver your request.{' '}
                <strong>Note:</strong> Your appointment is not confirmed until{' '}
                {BUSINESS_INFO.contactPerson} reviews your request and confirms the visit
                time with you.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#25D366] text-white text-xs font-bold hover:bg-[#1ebe5d] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Open WhatsApp Again
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-emerald-300 text-emerald-900 text-xs font-bold hover:bg-emerald-100 transition-colors"
                >
                  {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Message Copied' : 'Copy Booking Message'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* 1. Customer Name */}
          <div>
            <label
              htmlFor="customerName"
              className="block text-sm font-semibold text-[#071D62] mb-1.5"
            >
              Customer Name <span className="text-[#F36B21]">*</span>
            </label>
            <input
              id="customerName"
              type="text"
              value={customerName}
              onChange={(e) => {
                setCustomerName(e.target.value);
                if (errors.customerName) setErrors((p) => ({ ...p, customerName: undefined }));
              }}
              placeholder="Enter your full name"
              className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#F5F7FA] focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                errors.customerName
                  ? 'border-red-400 focus:ring-red-200'
                  : 'border-slate-200 focus:border-[#1247A5] focus:ring-[#1247A5]/20'
              }`}
            />
            {errors.customerName && (
              <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.customerName}
              </p>
            )}
          </div>

          {/* 2. Mobile Number */}
          <div>
            <label
              htmlFor="mobileNumber"
              className="block text-sm font-semibold text-[#071D62] mb-1.5"
            >
              Mobile Number <span className="text-[#F36B21]">*</span>
            </label>
            <input
              id="mobileNumber"
              type="tel"
              inputMode="tel"
              value={mobileNumber}
              onChange={(e) => {
                setMobileNumber(e.target.value);
                if (errors.mobileNumber) setErrors((p) => ({ ...p, mobileNumber: undefined }));
              }}
              placeholder="e.g. 9876543210"
              className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#F5F7FA] focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                errors.mobileNumber
                  ? 'border-red-400 focus:ring-red-200'
                  : 'border-slate-200 focus:border-[#1247A5] focus:ring-[#1247A5]/20'
              }`}
            />
            {errors.mobileNumber && (
              <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.mobileNumber}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* 3. Service Category */}
          <div>
            <label
              htmlFor="serviceCategory"
              className="block text-sm font-semibold text-[#071D62] mb-1.5"
            >
              Service Category <span className="text-[#F36B21]">*</span>
            </label>
            <select
              id="serviceCategory"
              value={serviceCategory}
              onChange={(e) => {
                const nextCategory = e.target.value as 'Plumbing' | 'Electrical';
                setServiceCategory(nextCategory);
                const firstService =
                  nextCategory === 'Plumbing'
                    ? PLUMBING_SERVICES[0].name
                    : ELECTRICAL_SERVICES[0].name;
                setSpecificService(firstService);
              }}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-[#F5F7FA] focus:bg-white focus:outline-none focus:border-[#1247A5] focus:ring-2 focus:ring-[#1247A5]/20 transition-all"
            >
              <option value="Plumbing">Plumbing</option>
              <option value="Electrical">Electrical</option>
            </select>
          </div>

          {/* 4. Select Specific Service */}
          <div>
            <label
              htmlFor="specificService"
              className="block text-sm font-semibold text-[#071D62] mb-1.5"
            >
              Select Specific Service <span className="text-[#F36B21]">*</span>
            </label>
            <select
              id="specificService"
              value={specificService}
              onChange={(e) => {
                setSpecificService(e.target.value);
                if (errors.specificService) {
                  setErrors((p) => ({ ...p, specificService: undefined }));
                }
              }}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-[#F5F7FA] focus:bg-white focus:outline-none focus:border-[#1247A5] focus:ring-2 focus:ring-[#1247A5]/20 transition-all"
            >
              {availableServices.map((srv) => (
                <option key={srv} value={srv}>
                  {srv}
                </option>
              ))}
            </select>
            {errors.specificService && (
              <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.specificService}
              </p>
            )}
          </div>
        </div>

        {/* 5. Full Address */}
        <div>
          <label
            htmlFor="fullAddress"
            className="block text-sm font-semibold text-[#071D62] mb-1.5"
          >
            Full Address <span className="text-[#F36B21]">*</span>
          </label>
          <input
            id="fullAddress"
            type="text"
            value={fullAddress}
            onChange={(e) => {
              setFullAddress(e.target.value);
              if (errors.fullAddress) setErrors((p) => ({ ...p, fullAddress: undefined }));
            }}
            placeholder="House/Flat No., Street, Colony, Landmark (e.g., Nagaram, Hyderabad)"
            className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#F5F7FA] focus:bg-white focus:outline-none focus:ring-2 transition-all ${
              errors.fullAddress
                ? 'border-red-400 focus:ring-red-200'
                : 'border-slate-200 focus:border-[#1247A5] focus:ring-[#1247A5]/20'
            }`}
          />
          {errors.fullAddress && (
            <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.fullAddress}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* 6. Preferred Date */}
          <div>
            <label
              htmlFor="preferredDate"
              className="block text-sm font-semibold text-[#071D62] mb-1.5"
            >
              Preferred Date <span className="text-[#F36B21]">*</span>
            </label>
            <input
              id="preferredDate"
              type="date"
              min={todayStr}
              value={preferredDate}
              onChange={(e) => {
                setPreferredDate(e.target.value);
                if (errors.preferredDate) setErrors((p) => ({ ...p, preferredDate: undefined }));
              }}
              className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#F5F7FA] focus:bg-white focus:outline-none focus:ring-2 transition-all ${
                errors.preferredDate
                  ? 'border-red-400 focus:ring-red-200'
                  : 'border-slate-200 focus:border-[#1247A5] focus:ring-[#1247A5]/20'
              }`}
            />
            {errors.preferredDate && (
              <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" />
                {errors.preferredDate}
              </p>
            )}
          </div>

          {/* 7. Preferred Time */}
          <div>
            <label
              htmlFor="preferredTime"
              className="block text-sm font-semibold text-[#071D62] mb-1.5"
            >
              Preferred Time <span className="text-[#F36B21]">*</span>
            </label>
            <select
              id="preferredTime"
              value={preferredTime}
              onChange={(e) => {
                setPreferredTime(e.target.value);
                if (errors.preferredTime) setErrors((p) => ({ ...p, preferredTime: undefined }));
              }}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm bg-[#F5F7FA] focus:bg-white focus:outline-none focus:border-[#1247A5] focus:ring-2 focus:ring-[#1247A5]/20 transition-all"
            >
              {TIME_SLOTS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 8. Describe Your Problem */}
        <div>
          <label
            htmlFor="problemDescription"
            className="block text-sm font-semibold text-[#071D62] mb-1.5"
          >
            Describe Your Problem <span className="text-[#F36B21]">*</span>
          </label>
          <textarea
            id="problemDescription"
            rows={4}
            value={problemDescription}
            onChange={(e) => {
              setProblemDescription(e.target.value);
              if (errors.problemDescription) {
                setErrors((p) => ({ ...p, problemDescription: undefined }));
              }
            }}
            placeholder="Briefly explain the issue (e.g., kitchen sink pipe leaking, MCB tripping when using geyser, tap replacement)..."
            className={`w-full px-4 py-3 rounded-xl border text-sm bg-[#F5F7FA] focus:bg-white focus:outline-none focus:ring-2 transition-all ${
              errors.problemDescription
                ? 'border-red-400 focus:ring-red-200'
                : 'border-slate-200 focus:border-[#1247A5] focus:ring-[#1247A5]/20'
            }`}
          />
          {errors.problemDescription && (
            <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {errors.problemDescription}
            </p>
          )}
        </div>

        <div className="pt-2">
          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#F36B21] hover:bg-[#d95814] text-white font-extrabold text-base tracking-wide shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            <MessageCircle className="w-5 h-5" />
            BOOK MY SERVICE
          </button>
          <p className="mt-3 text-xs text-slate-500">
            Clicking &ldquo;BOOK MY SERVICE&rdquo; opens WhatsApp with your booking
            details pre-filled. You must press Send in WhatsApp to submit, and the
            appointment is confirmed once Krishna replies.
          </p>
        </div>
      </form>
    </div>
  );
};
