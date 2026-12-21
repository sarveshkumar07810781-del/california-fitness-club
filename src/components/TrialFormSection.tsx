import { useEffect, useState, type FormEvent } from 'react';
import { Check, CheckCircle2, Copy, ExternalLink, ShieldCheck } from 'lucide-react';
import {
  CLUB_INFO,
  FITNESS_GOALS,
  PREFERRED_TIMES,
  buildWhatsAppInquiryUrl,
  type FitnessGoalOption,
  type PreferredTimeOption,
} from '../data/clubData';
import { WhatsAppIcon } from './Icons';

interface TrialFormSectionProps {
  selectedGoal: FitnessGoalOption;
  onGoalChange: (goal: FitnessGoalOption) => void;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
}

export function TrialFormSection({
  selectedGoal,
  onGoalChange,
}: TrialFormSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredTime, setPreferredTime] =
    useState<PreferredTimeOption>('Evening / Late Night');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSubmittedUrl(null);
    setSubmittedSummary(null);
  }, [selectedGoal]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = fullName.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    if (digitsOnly.length < 8 || digitsOnly.length > 15) {
      nextErrors.phone =
        'Please enter a valid UAE mobile or WhatsApp number (e.g. +971 50 123 4567).';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    const cleanName = fullName.trim();
    const cleanPhone = phone.trim();
    const waUrl = buildWhatsAppInquiryUrl({
      name: cleanName,
      phone: cleanPhone,
      goal: selectedGoal,
      time: preferredTime,
    });

    const summary = `Hello California Fitness Club! I visited your website and would like to inquire:\n• Name: ${cleanName}\n• Phone: ${cleanPhone}\n• Goal: ${selectedGoal}\n• Preferred Time: ${preferredTime}`;

    setSubmittedUrl(waUrl);
    setSubmittedSummary(summary);
    setCopied(false);

    // Open WhatsApp seamlessly using standard anchor navigation
    const anchor = document.createElement('a');
    anchor.href = waUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleCopyMessage = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="free-trial" className="py-20 sm:py-28 bg-[#111827] reveal-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Context Column */}
          <div className="lg:col-span-5 lg:pt-4">
            <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#38BDF8] mb-3">
              Complimentary Pass
            </p>
            <h2
              className="font-display font-bold text-white tracking-tight text-[clamp(1.75rem,3vw,2.5rem)] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Experience the Club Before You Commit
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#94A3B8] leading-relaxed">
              No online payment or obligation. Reserve your 1-day trial pass or
              ask our Al Nahda reception desk about club access, pool schedules,
              and personal training directly on WhatsApp.
            </p>

            <div className="mt-8 space-y-5 border-t border-slate-800 pt-8">
              <div className="flex items-start gap-3.5">
                <CheckCircle2
                  className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Direct Reception Desk Response
                  </h3>
                  <p className="text-sm text-[#94A3B8] mt-1">
                    Instant WhatsApp chat with our Al Nahda 2 team during daily
                    operating hours until 12:00 AM.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <ShieldCheck
                  className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Zero Hidden Obligations
                  </h3>
                  <p className="text-sm text-[#94A3B8] mt-1">
                    Tour the strength floor, indoor swimming pool, and sauna
                    suite in person at your preferred time of day.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-[#1F2937] border border-slate-700/80 rounded-2xl p-6 sm:p-8 lg:p-10 shadow-2xl shadow-black/30">
              <div className="mb-7">
                <h3 className="font-display font-bold text-2xl text-white">
                  Book Your Free Trial Pass
                </h3>
                <p className="mt-2 text-sm text-[#94A3B8] leading-relaxed">
                  Fill in your details below to send an instant inquiry directly
                  to our Al Nahda reception desk on WhatsApp.
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="trial-full-name"
                      className="block text-sm font-medium text-slate-200 mb-2"
                    >
                      Full Name <span className="text-[#38BDF8]">*</span>
                    </label>
                    <input
                      id="trial-full-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName) {
                          setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }
                      }}
                      placeholder="e.g. Tariq Al Mansoori"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'name-error' : undefined}
                      className={`w-full rounded-lg bg-[#111827] border px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-[#38BDF8] focus:border-[#38BDF8] ${
                        errors.fullName ? 'border-rose-400' : 'border-slate-700'
                      }`}
                    />
                    {errors.fullName && (
                      <p id="name-error" className="mt-1.5 text-xs text-rose-300">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  {/* UAE Mobile / WhatsApp Number */}
                  <div>
                    <label
                      htmlFor="trial-phone"
                      className="block text-sm font-medium text-slate-200 mb-2"
                    >
                      UAE Mobile / WhatsApp Number{' '}
                      <span className="text-[#38BDF8]">*</span>
                    </label>
                    <input
                      id="trial-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) {
                          setErrors((prev) => ({ ...prev, phone: undefined }));
                        }
                      }}
                      placeholder="+971 50 123 4567"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      className={`w-full rounded-lg bg-[#111827] border px-4 py-3 text-sm text-white placeholder:text-slate-500 transition-colors tabular-nums focus:outline-none focus:ring-2 focus:ring-[#38BDF8] focus:border-[#38BDF8] ${
                        errors.phone ? 'border-rose-400' : 'border-slate-700'
                      }`}
                    />
                    {errors.phone && (
                      <p id="phone-error" className="mt-1.5 text-xs text-rose-300">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Fitness Goal Dropdown */}
                  <div>
                    <label
                      htmlFor="trial-goal"
                      className="block text-sm font-medium text-slate-200 mb-2"
                    >
                      Fitness Goal
                    </label>
                    <select
                      id="trial-goal"
                      name="goal"
                      value={selectedGoal}
                      onChange={(e) =>
                        onGoalChange(e.target.value as FitnessGoalOption)
                      }
                      className="w-full rounded-lg bg-[#111827] border border-slate-700 px-4 py-3 text-sm text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#38BDF8] focus:border-[#38BDF8]"
                    >
                      {FITNESS_GOALS.map((goal) => (
                        <option key={goal} value={goal} className="bg-[#111827] text-white">
                          {goal}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Preferred Time Dropdown */}
                  <div>
                    <label
                      htmlFor="trial-time"
                      className="block text-sm font-medium text-slate-200 mb-2"
                    >
                      Preferred Time
                    </label>
                    <select
                      id="trial-time"
                      name="preferredTime"
                      value={preferredTime}
                      onChange={(e) =>
                        setPreferredTime(e.target.value as PreferredTimeOption)
                      }
                      className="w-full rounded-lg bg-[#111827] border border-slate-700 px-4 py-3 text-sm text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#38BDF8] focus:border-[#38BDF8]"
                    >
                      {PREFERRED_TIMES.map((slot) => (
                        <option key={slot} value={slot} className="bg-[#111827] text-white">
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full mt-2 inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm sm:text-base font-semibold text-[#0B1120] bg-[#38BDF8] hover:bg-[#7DD3FC] rounded-lg transition-colors duration-150 shadow-lg shadow-[#38BDF8]/15 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#1F2937] focus-visible:ring-[#38BDF8]"
                >
                  <WhatsAppIcon className="w-5 h-5 shrink-0" />
                  Send Inquiry on WhatsApp
                </button>

                <p className="text-center text-xs text-[#94A3B8]">
                  Direct to Al Nahda Reception:{' '}
                  <a
                    href={CLUB_INFO.phoneHref}
                    className="text-slate-200 hover:text-[#38BDF8] tabular-nums transition-colors"
                  >
                    {CLUB_INFO.phoneDisplay}
                  </a>
                </p>
              </form>

              {/* Confirmation / Fallback Panel after submission */}
              {submittedUrl && submittedSummary && (
                <div
                  role="status"
                  aria-live="polite"
                  className="mt-6 rounded-xl border border-[#38BDF8]/40 bg-[#111827]/90 p-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#38BDF8] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-semibold text-white">
                        Your WhatsApp inquiry is ready
                      </p>
                      <p className="mt-1 text-xs text-[#94A3B8]">
                        If WhatsApp did not open automatically, click below to
                        send your pre-filled message to our Al Nahda reception
                        desk.
                      </p>
                      <pre className="mt-3 whitespace-pre-wrap rounded-lg bg-[#1F2937] border border-slate-700/70 p-3 text-xs text-slate-200 font-sans leading-relaxed">
                        {submittedSummary}
                      </pre>
                      <div className="mt-4 flex flex-wrap items-center gap-3">
                        <a
                          href={submittedUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#0B1120] bg-[#38BDF8] hover:bg-[#7DD3FC] rounded-lg transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                          Open WhatsApp Chat
                        </a>
                        <button
                          type="button"
                          onClick={handleCopyMessage}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-slate-200 border border-slate-600 hover:border-slate-400 rounded-lg transition-colors cursor-pointer"
                        >
                          {copied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              Copy Message
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
