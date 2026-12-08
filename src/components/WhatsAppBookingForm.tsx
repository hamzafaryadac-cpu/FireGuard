import { FormEvent, useEffect, useState } from 'react';
import { ArrowRight, Check, Copy, ExternalLink } from 'lucide-react';
import { buildWhatsAppMessage, buildWhatsAppUrl } from '@/src/lib/whatsapp';

const SERVICE_OPTIONS = [
  'New System Installation',
  'Existing System Upgrade',
  'Preventive Maintenance (AMC)',
  'Inspection & Testing',
  'Fire Alarm Servicing',
  'Fire Safety Training',
  'Equipment Enquiry',
];

const PROPERTY_OPTIONS = [
  'Commercial Office',
  'Warehouse / Industrial',
  'Residential Complex',
  'Retail / Hospitality',
  'Healthcare / Education',
];

const TIME_OPTIONS = [
  'Morning (09:00 – 12:00)',
  'Afternoon (12:00 – 16:00)',
  'Evening (16:00 – 19:00)',
  'Urgent Site Visit',
];

interface WhatsAppBookingFormProps {
  defaultServiceType?: string;
  contextItem?: string;
  onSuccess?: () => void;
}

export function WhatsAppBookingForm({
  defaultServiceType = 'New System Installation',
  contextItem,
  onSuccess,
}: WhatsAppBookingFormProps) {
  const [serviceType, setServiceType] = useState(defaultServiceType);
  const [propertyType, setPropertyType] = useState(PROPERTY_OPTIONS[0]);
  const [city, setCity] = useState('');
  const [preferredTime, setPreferredTime] = useState(TIME_OPTIONS[0]);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);
  const [preparedText, setPreparedText] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setServiceType(defaultServiceType);
    setPreparedUrl(null);
  }, [defaultServiceType, contextItem]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!city.trim()) {
      setError('Please enter your city or district so we can route the right field team.');
      return;
    }
    setError('');
    const payload = {
      serviceType,
      propertyType,
      city,
      preferredTime,
      note,
      contextItem,
    };
    setPreparedText(buildWhatsAppMessage(payload));
    setPreparedUrl(buildWhatsAppUrl(payload));
    onSuccess?.();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(preparedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (preparedUrl) {
    return (
      <div className="space-y-5">
        <div className="border border-[#E3E1DC] bg-[#F7F6F3] p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C83E1C] mb-2">
            Ready to send on WhatsApp
          </p>
          <p className="text-sm text-[#1C1F24] mb-3">
            Your consultation details are formatted below. Continue directly to WhatsApp to send this message to our engineering desk.
          </p>
          <pre className="whitespace-pre-wrap text-xs bg-white border border-[#E3E1DC] p-3 text-[#1C1F24] font-sans leading-relaxed">
            {preparedText}
          </pre>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={preparedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 bg-[#C83E1C] hover:bg-[#B93A1A] text-white font-semibold text-sm transition-colors whitespace-nowrap"
          >
            <span>Open WhatsApp Chat</span>
            <ExternalLink className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 border border-[#1C1F24] text-[#1C1F24] hover:bg-[#F7F6F3] font-medium text-sm transition-colors whitespace-nowrap"
          >
            {copied ? <Check className="w-4 h-4 stroke-[1.5]" /> : <Copy className="w-4 h-4 stroke-[1.5]" />}
            <span>{copied ? 'Copied' : 'Copy Message'}</span>
          </button>
          <button
            type="button"
            onClick={() => setPreparedUrl(null)}
            className="inline-flex items-center justify-center min-h-[46px] px-4 py-3 text-sm font-medium text-[#5B6470] hover:text-[#1C1F24] transition-colors"
          >
            Edit details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {contextItem && (
        <div className="border border-[#E3E1DC] bg-[#F7F6F3] px-4 py-3 text-sm text-[#1C1F24]">
          <span className="text-[#5B6470]">Selected reference: </span>
          <span className="font-semibold">{contextItem}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="fg-service-type" className="block text-sm font-medium text-[#1C1F24] mb-1.5">
            Service Type
          </label>
          <select
            id="fg-service-type"
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            className="w-full min-h-[44px] px-3 py-2 bg-white border border-[#E3E1DC] text-[#1C1F24] text-sm focus:border-[#1C1F24] focus:outline-none"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="fg-property-type" className="block text-sm font-medium text-[#1C1F24] mb-1.5">
            Property Type
          </label>
          <select
            id="fg-property-type"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            className="w-full min-h-[44px] px-3 py-2 bg-white border border-[#E3E1DC] text-[#1C1F24] text-sm focus:border-[#1C1F24] focus:outline-none"
          >
            {PROPERTY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="fg-city" className="block text-sm font-medium text-[#1C1F24] mb-1.5">
            City / District <span className="text-[#C83E1C]">*</span>
          </label>
          <input
            id="fg-city"
            type="text"
            required
            placeholder="e.g., Metro North Industrial Zone"
            value={city}
            onChange={(e) => {
              setCity(e.target.value);
              if (error) setError('');
            }}
            className="w-full min-h-[44px] px-3 py-2 bg-white border border-[#E3E1DC] text-[#1C1F24] text-sm placeholder:text-[#5B6470]/70 focus:border-[#1C1F24] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="fg-preferred-time" className="block text-sm font-medium text-[#1C1F24] mb-1.5">
            Preferred Callback / Visit Time
          </label>
          <select
            id="fg-preferred-time"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="w-full min-h-[44px] px-3 py-2 bg-white border border-[#E3E1DC] text-[#1C1F24] text-sm focus:border-[#1C1F24] focus:outline-none"
          >
            {TIME_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="fg-note" className="block text-sm font-medium text-[#1C1F24] mb-1.5">
          Short Note (floors, equipment count, or compliance deadline)
        </label>
        <textarea
          id="fg-note"
          rows={3}
          placeholder="Optional: Tell us about your facility size, existing system, or required equipment quantities."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="w-full px-3 py-2.5 bg-white border border-[#E3E1DC] text-[#1C1F24] text-sm placeholder:text-[#5B6470]/70 focus:border-[#1C1F24] focus:outline-none resize-y"
        />
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-[#B93A1A]">
          {error}
        </p>
      )}

      <button
        type="submit"
        className="group inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 bg-[#C83E1C] hover:bg-[#B93A1A] text-white font-semibold text-sm transition-colors whitespace-nowrap"
      >
        <span>Continue to WhatsApp</span>
        <ArrowRight className="w-4 h-4 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
      </button>
    </form>
  );
}
