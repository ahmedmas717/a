'use client';

import { useState } from 'react';
import { Check, ChevronRight, CreditCard, Lock, PartyPopper } from 'lucide-react';
import { SPECIALTIES, WORK_TYPES, EXPERIENCE_LEVELS } from '@/types';

const STEPS = ['Job Details', 'Hospital Info', 'Compensation', 'Payment'];

type FormData = {
  // Step 1
  title: string;
  specialty: string;
  description: string;
  experience: string;
  workType: string;
  // Step 2
  hospitalName: string;
  city: string;
  country: string;
  website: string;
  hospitalDescription: string;
  // Step 3
  salaryMin: string;
  salaryMax: string;
  currency: string;
  contractLength: string;
  // Step 4 (fake payment)
  cardNumber: string;
  expiry: string;
  cvv: string;
  cardName: string;
};

const initialForm: FormData = {
  title: '',
  specialty: '',
  description: '',
  experience: '',
  workType: '',
  hospitalName: '',
  city: '',
  country: '',
  website: '',
  hospitalDescription: '',
  salaryMin: '',
  salaryMax: '',
  currency: 'USD',
  contractLength: '',
  cardNumber: '',
  expiry: '',
  cvv: '',
  cardName: '',
};

function StepIndicator({ current }: { current: number }) {
  return (
    <div className="flex items-center justify-center gap-0 mb-10">
      {STEPS.map((step, i) => (
        <div key={step} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all ${
                i < current
                  ? 'border-teal-500 bg-teal-500 text-white'
                  : i === current
                  ? 'border-teal-500 bg-white text-teal-600'
                  : 'border-gray-200 bg-white text-gray-400'
              }`}
            >
              {i < current ? <Check size={16} /> : i + 1}
            </div>
            <span
              className={`text-xs mt-1 font-medium whitespace-nowrap ${
                i === current ? 'text-teal-600' : i < current ? 'text-gray-600' : 'text-gray-400'
              }`}
            >
              {step}
            </span>
          </div>
          {i < STEPS.length - 1 && (
            <div
              className={`w-12 sm:w-20 h-0.5 mb-5 mx-1 ${i < current ? 'bg-teal-500' : 'bg-gray-200'}`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default function PostJobPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<FormData>(initialForm);
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);

  const update = (field: keyof FormData, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    // Fake payment delay
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setProcessing(false);
    setSuccess(true);
  };

  const formatCardNumber = (val: string) => {
    const nums = val.replace(/\D/g, '').slice(0, 16);
    return nums.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatExpiry = (val: string) => {
    const nums = val.replace(/\D/g, '').slice(0, 4);
    if (nums.length > 2) return nums.slice(0, 2) + '/' + nums.slice(2);
    return nums;
  };

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="bg-white rounded-3xl border border-gray-100 p-10 max-w-lg w-full text-center shadow-lg">
          <div className="text-6xl mb-4">🎉</div>
          <h1 className="text-2xl font-extrabold mb-2" style={{ color: '#0A2540' }}>
            Your Job is Now Live!
          </h1>
          <p className="text-gray-500 text-sm mb-6 leading-relaxed">
            Thousands of qualified doctors can now find your listing. You&apos;ll start receiving applications within 24 hours.
          </p>

          <div className="bg-gray-50 rounded-2xl p-5 text-left mb-6 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Job Title</span>
              <span className="font-semibold" style={{ color: '#0A2540' }}>{form.title || 'Your Job'}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Hospital</span>
              <span className="font-semibold" style={{ color: '#0A2540' }}>{form.hospitalName || 'Your Hospital'}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Location</span>
              <span className="font-semibold" style={{ color: '#0A2540' }}>{form.city}, {form.country}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Listing Duration</span>
              <span className="font-semibold text-green-600">30 days active</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Amount Charged</span>
              <span className="font-semibold" style={{ color: '#0A2540' }}>$299.00</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Status</span>
              <span className="flex items-center gap-1 text-green-600 font-semibold">
                <Check size={14} /> Live
              </span>
            </div>
          </div>

          <p className="text-xs text-gray-400 mb-6">
            A confirmation receipt has been sent to your email. Your listing will be reviewed within 1 hour.
          </p>

          <div className="flex flex-col gap-3">
            <a
              href="/"
              style={{ backgroundColor: '#00B4A6' }}
              className="block py-3 rounded-xl text-white font-bold text-sm hover:opacity-90 transition-opacity"
            >
              Return to Homepage
            </a>
            <button
              onClick={() => { setSuccess(false); setStep(0); setForm(initialForm); }}
              className="py-3 rounded-xl font-bold text-sm border-2 hover:bg-gray-50 transition-colors"
              style={{ borderColor: '#0A2540', color: '#0A2540' }}
            >
              Post Another Job
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f8f9fa' }}>
      {/* Header */}
      <div style={{ backgroundColor: '#0A2540' }} className="py-10 px-4 text-white text-center">
        <h1 className="text-3xl font-extrabold mb-2">Post a Job on MedRoles</h1>
        <p className="text-gray-400 text-sm">Reach thousands of qualified doctors worldwide. $299 for 30 days.</p>
        <div className="flex items-center justify-center gap-2 mt-3 text-xs" style={{ color: '#00B4A6' }}>
          <Lock size={12} /> Secure checkout · No hidden fees
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-10">
        <StepIndicator current={step} />

        <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 shadow-sm">
          {/* STEP 1: Job Details */}
          {step === 0 && (
            <form onSubmit={(e) => { e.preventDefault(); next(); }}>
              <h2 className="text-xl font-bold mb-6" style={{ color: '#0A2540' }}>Step 1: Job Details</h2>
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Job Title *</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Consultant Cardiologist"
                    value={form.title}
                    onChange={(e) => update('title', e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-teal-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Specialty *</label>
                  <select
                    required
                    value={form.specialty}
                    onChange={(e) => update('specialty', e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-teal-400"
                  >
                    <option value="">Select a specialty</option>
                    {SPECIALTIES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Job Description *</label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Describe the role, responsibilities, and what makes this opportunity special..."
                    value={form.description}
                    onChange={(e) => update('description', e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-teal-400 resize-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Work Type *</label>
                    <select
                      required
                      value={form.workType}
                      onChange={(e) => update('workType', e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-teal-400"
                    >
                      <option value="">Select</option>
                      {WORK_TYPES.map((w) => <option key={w} value={w}>{w}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Experience Required *</label>
                    <select
                      required
                      value={form.experience}
                      onChange={(e) => update('experience', e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-teal-400"
                    >
                      <option value="">Select</option>
                      {EXPERIENCE_LEVELS.map((e) => <option key={e} value={e}>{e}</option>)}
                    </select>
                  </div>
                </div>
              </div>
              <div className="flex justify-end mt-6">
                <button
                  type="submit"
                  style={{ backgroundColor: '#00B4A6' }}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-white font-semibold text-sm hover:opacity-90 transition-opacity"
                >
                  Next: Hospital Info <ChevronRight size={16} />
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: Hospital Details */}
          {step === 1 && (
            <form onSubmit={(e) => { e.preventDefault(); next(); }}>
              <h2 className="text-xl font-bold mb-6" style={{ color: '#0A2540' }}>Step 2: Hospital Details</h2>
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Hospital / Clinic Name *</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Cleveland Clinic"
                    value={form.hospitalName}
                    onChange={(e) => update('hospitalName', e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-teal-400"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">City *</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Dubai"
                      value={form.city}
                      onChange={(e) => update('city', e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-teal-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Country *</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. UAE"
                      value={form.country}
                      onChange={(e) => update('country', e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-teal-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Hospital Website</label>
                  <input
                    type="url"
                    placeholder="https://www.yourhospital.com"
                    value={form.website}
                    onChange={(e) => update('website', e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-teal-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">About Your Hospital *</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Brief description of your hospital — specialties, size, reputation, location..."
                    value={form.hospitalDescription}
                    onChange={(e) => update('hospitalDescription', e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-teal-400 resize-none"
                  />
                </div>
              </div>
              <div className="flex justify-between mt-6">
                <button
                  type="button"
                  onClick={back}
                  className="px-6 py-2.5 rounded-xl font-semibold text-sm border-2 hover:bg-gray-50 transition-colors"
                  style={{ borderColor: '#0A2540', color: '#0A2540' }}
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  style={{ backgroundColor: '#00B4A6' }}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-white font-semibold text-sm hover:opacity-90 transition-opacity"
                >
                  Next: Compensation <ChevronRight size={16} />
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: Compensation */}
          {step === 2 && (
            <form onSubmit={(e) => { e.preventDefault(); next(); }}>
              <h2 className="text-xl font-bold mb-6" style={{ color: '#0A2540' }}>Step 3: Compensation</h2>
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Currency *</label>
                  <select
                    required
                    value={form.currency}
                    onChange={(e) => update('currency', e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-teal-400"
                  >
                    <option value="USD">USD – US Dollar</option>
                    <option value="GBP">GBP – British Pound</option>
                    <option value="AUD">AUD – Australian Dollar</option>
                    <option value="AED">AED – UAE Dirham</option>
                    <option value="INR">INR – Indian Rupee</option>
                    <option value="SGD">SGD – Singapore Dollar</option>
                    <option value="EUR">EUR – Euro</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Minimum Salary *</label>
                    <input
                      required
                      type="number"
                      placeholder="e.g. 300000"
                      value={form.salaryMin}
                      onChange={(e) => update('salaryMin', e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-teal-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Maximum Salary *</label>
                    <input
                      required
                      type="number"
                      placeholder="e.g. 450000"
                      value={form.salaryMax}
                      onChange={(e) => update('salaryMax', e.target.value)}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-teal-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Contract Length *</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Permanent, 2-year renewable, 3 months"
                    value={form.contractLength}
                    onChange={(e) => update('contractLength', e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-teal-400"
                  />
                </div>

                <div
                  className="rounded-xl p-4 text-sm"
                  style={{ backgroundColor: '#E6F7F6', color: '#0A2540' }}
                >
                  <strong>Tip:</strong> Jobs with a clearly displayed salary range receive up to 3× more applications. Doctors value salary transparency.
                </div>
              </div>
              <div className="flex justify-between mt-6">
                <button
                  type="button"
                  onClick={back}
                  className="px-6 py-2.5 rounded-xl font-semibold text-sm border-2 hover:bg-gray-50 transition-colors"
                  style={{ borderColor: '#0A2540', color: '#0A2540' }}
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  style={{ backgroundColor: '#00B4A6' }}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-white font-semibold text-sm hover:opacity-90 transition-opacity"
                >
                  Next: Payment <ChevronRight size={16} />
                </button>
              </div>
            </form>
          )}

          {/* STEP 4: Payment */}
          {step === 3 && (
            <form onSubmit={handlePayment}>
              <h2 className="text-xl font-bold mb-2" style={{ color: '#0A2540' }}>Step 4: Payment</h2>
              <p className="text-sm text-gray-500 mb-6">Your listing goes live immediately after payment.</p>

              {/* Pricing box */}
              <div
                className="rounded-2xl p-5 mb-6 border-2"
                style={{ borderColor: '#00B4A6', backgroundColor: '#E6F7F6' }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-lg" style={{ color: '#0A2540' }}>Standard Listing</div>
                    <ul className="text-xs text-gray-600 mt-2 space-y-1">
                      <li>✓ 30 days active</li>
                      <li>✓ Featured on homepage</li>
                      <li>✓ Email alerts to matching doctors</li>
                      <li>✓ Specialty and country filtering</li>
                    </ul>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-extrabold" style={{ color: '#00B4A6' }}>$299</div>
                    <div className="text-xs text-gray-500">one-time</div>
                  </div>
                </div>
              </div>

              {/* Fake card form */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Name on Card *</label>
                  <input
                    required
                    type="text"
                    placeholder="Dr. Jane Smith"
                    value={form.cardName}
                    onChange={(e) => update('cardName', e.target.value)}
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-teal-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5">Card Number *</label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                    <input
                      required
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      value={form.cardNumber}
                      onChange={(e) => update('cardNumber', formatCardNumber(e.target.value))}
                      className="w-full border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:border-teal-400 font-mono"
                      maxLength={19}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">Expiry *</label>
                    <input
                      required
                      type="text"
                      placeholder="MM/YY"
                      value={form.expiry}
                      onChange={(e) => update('expiry', formatExpiry(e.target.value))}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-teal-400 font-mono"
                      maxLength={5}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1.5">CVV *</label>
                    <input
                      required
                      type="text"
                      placeholder="123"
                      value={form.cvv}
                      onChange={(e) => update('cvv', e.target.value.replace(/\D/g, '').slice(0, 4))}
                      className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-teal-400 font-mono"
                      maxLength={4}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 mt-4 text-xs text-gray-400">
                <Lock size={12} />
                Secured by 256-bit SSL encryption. Your card details are never stored.
              </div>

              <div className="flex justify-between mt-6">
                <button
                  type="button"
                  onClick={back}
                  disabled={processing}
                  className="px-6 py-2.5 rounded-xl font-semibold text-sm border-2 hover:bg-gray-50 transition-colors disabled:opacity-50"
                  style={{ borderColor: '#0A2540', color: '#0A2540' }}
                >
                  ← Back
                </button>
                <button
                  type="submit"
                  disabled={processing}
                  style={{ backgroundColor: processing ? '#9ca3af' : '#00B4A6' }}
                  className="flex items-center gap-2 px-8 py-2.5 rounded-xl text-white font-bold text-sm transition-all"
                >
                  {processing ? (
                    <>
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Processing...
                    </>
                  ) : (
                    <>
                      <Lock size={14} /> Complete Payment — $299
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-8 text-xs text-gray-400">
          <span className="flex items-center gap-1.5">🔒 Secure payment</span>
          <span className="flex items-center gap-1.5">⚡ Live in under 1 hour</span>
          <span className="flex items-center gap-1.5">💳 No subscription</span>
          <span className="flex items-center gap-1.5">📞 Support included</span>
        </div>
      </div>
    </div>
  );
}
