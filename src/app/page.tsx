'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Search, ChevronDown, CheckCircle } from 'lucide-react';
import { jobs } from '@/data/jobs';
import { SPECIALTIES } from '@/types';
import JobCard from '@/components/jobs/JobCard';

const specialtyIcons: Record<string, string> = {
  'General Practitioner': '🩺',
  'Cardiologist': '❤️',
  'Surgeon': '🔪',
  'Orthopaedic Surgeon': '🦴',
  'Neurologist': '🧠',
  'Oncologist': '🎗️',
  'Paediatrician': '👶',
  'Psychiatrist': '💭',
  'Radiologist': '🔬',
  'Emergency Medicine': '🚑',
  'Anaesthesiologist': '💉',
  'Dermatologist': '🌡️',
  'Gynaecologist': '🏥',
  'Ophthalmologist': '👁️',
  'ENT Specialist': '👂',
  'Gastroenterologist': '🫁',
  'Nephrologist': '🫘',
  'Urologist': '⚕️',
  'Endocrinologist': '🧬',
  'Pathologist': '🔭',
  'ICU / Intensivist': '🛏️',
  'Locum Doctor': '📋',
  'Telemedicine Doctor': '💻',
  'Medical Director': '🏢',
  'Resident / Junior Doctor': '📚',
};

const faqs = [
  {
    q: 'Is it free for doctors to apply?',
    a: 'Yes, 100% free. Doctors never pay anything to browse jobs, create a profile, or apply. Only hospitals and employers pay to list jobs.',
  },
  {
    q: 'How much does it cost to post a job?',
    a: 'Job listings are priced at $299 per listing, active for 30 days. This gives your vacancy maximum exposure to thousands of qualified doctors worldwide.',
  },
  {
    q: "How do I apply for a job?",
    a: "Simply browse the listings, click on a job you're interested in, and click the Apply Now button. You'll be directed to the employer's application process.",
  },
  {
    q: 'What specialties do you cover?',
    a: 'We cover all medical specialties — from General Practice to highly specialised consultants like Neurosurgeons, Cardiologists, Oncologists, and more. Over 25 specialties and growing.',
  },
  {
    q: 'Do you have international jobs?',
    a: 'Yes. We feature jobs from the USA, UK, UAE, Australia, Singapore, India, and many more countries. Filter by country on our Jobs page to find roles near you or abroad.',
  },
];

export default function HomePage() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const latestJobs = jobs.slice(0, 10);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `/jobs?q=${encodeURIComponent(searchQuery)}`;
  };

  return (
    <div>
      {/* HERO */}
      <section
        style={{ background: 'linear-gradient(135deg, #0A2540 0%, #0d3560 60%, #0A2540 100%)' }}
        className="text-white py-20 px-4"
      >
        <div className="max-w-4xl mx-auto text-center">
          <div
            className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-wider"
            style={{ backgroundColor: 'rgba(0,180,166,0.2)', color: '#00B4A6' }}
          >
            Free for Doctors · Paid by Hospitals
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight mb-6">
            Find Your Next{' '}
            <span style={{ color: '#00B4A6' }}>Medical Role</span>
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
            The largest job board for doctors. Browse 1,200+ roles at top hospitals worldwide.
          </p>

          <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search by specialty, hospital, or location..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-4 rounded-xl text-gray-900 text-sm focus:outline-none"
              />
            </div>
            <button
              type="submit"
              style={{ backgroundColor: '#00B4A6' }}
              className="px-8 py-4 rounded-xl font-semibold text-white hover:opacity-90 transition-opacity text-sm whitespace-nowrap"
            >
              Search Jobs
            </button>
          </form>

          <p className="text-xs text-gray-400 mt-4">
            Popular:{' '}
            <Link href="/jobs?specialty=Cardiologist" className="underline hover:text-white">Cardiology</Link>
            {' · '}
            <Link href="/jobs?specialty=General+Practitioner" className="underline hover:text-white">GP</Link>
            {' · '}
            <Link href="/jobs?workType=Locum" className="underline hover:text-white">Locum</Link>
            {' · '}
            <Link href="/jobs?workType=Telemedicine" className="underline hover:text-white">Telemedicine</Link>
          </p>
        </div>
      </section>

      {/* STATS BAR */}
      <section style={{ backgroundColor: '#00B4A6' }} className="py-4 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-12 text-center text-sm font-semibold">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-extrabold">1,200+</span>
              <span className="opacity-90">Active Jobs</span>
            </div>
            <div className="hidden md:block w-px h-6 bg-white opacity-30" />
            <div className="flex items-center gap-2">
              <span className="text-2xl font-extrabold">$280K</span>
              <span className="opacity-90">Average Salary</span>
            </div>
            <div className="hidden md:block w-px h-6 bg-white opacity-30" />
            <div className="flex items-center gap-2">
              <span className="text-2xl font-extrabold">500+</span>
              <span className="opacity-90">Hospitals Hiring</span>
            </div>
            <div className="hidden md:block w-px h-6 bg-white opacity-30" />
            <div className="flex items-center gap-2">
              <span className="text-2xl font-extrabold">25+</span>
              <span className="opacity-90">Specialties</span>
            </div>
          </div>
        </div>
      </section>

      {/* TRUSTED BY */}
      <section className="py-12 bg-gray-50 border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-6">
            Trusted by doctors from
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14">
            {['Harvard Medical', 'Johns Hopkins', 'Mayo Clinic', 'Oxford Medicine', 'AIIMS Delhi'].map((name) => (
              <span key={name} className="text-sm font-bold text-gray-400 hover:text-gray-600 transition-colors cursor-default">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* EMAIL SIGNUP */}
      <section style={{ backgroundColor: '#0A2540' }} className="py-10 px-4">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-white font-bold text-xl mb-2">Get Weekly Job Alerts</h2>
          <p className="text-gray-400 text-sm mb-6">New medical roles delivered to your inbox every Monday. Free.</p>
          {subscribed ? (
            <div className="flex items-center justify-center gap-2" style={{ color: '#00B4A6' }}>
              <CheckCircle size={20} />
              <span className="font-semibold text-sm">You are subscribed! Check your inbox.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 text-sm focus:outline-none"
              />
              <button
                type="submit"
                style={{ backgroundColor: '#00B4A6' }}
                className="px-6 py-3 rounded-lg text-white font-semibold text-sm hover:opacity-90 transition-opacity whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </section>

      {/* LATEST JOBS */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold" style={{ color: '#0A2540' }}>Latest Jobs</h2>
              <p className="text-sm text-gray-500 mt-1">Freshest listings from top hospitals worldwide</p>
            </div>
            <Link href="/jobs" style={{ color: '#00B4A6' }} className="text-sm font-semibold hover:underline">
              View all jobs →
            </Link>
          </div>
          <div className="flex flex-col gap-4">
            {latestJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/jobs"
              style={{ backgroundColor: '#0A2540' }}
              className="inline-block px-8 py-3 rounded-xl text-white font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Browse All 1,200+ Jobs
            </Link>
          </div>
        </div>
      </section>

      {/* BROWSE BY SPECIALTY */}
      <section className="py-16 px-4" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold" style={{ color: '#0A2540' }}>Browse by Specialty</h2>
            <p className="text-sm text-gray-500 mt-2">Find roles in your area of expertise</p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {SPECIALTIES.map((specialty) => (
              <Link
                key={specialty}
                href={`/jobs?specialty=${encodeURIComponent(specialty)}`}
                className="bg-white rounded-xl p-4 text-center hover:shadow-md transition-all duration-200 border border-gray-100 group"
              >
                <div className="text-2xl mb-2">{specialtyIcons[specialty] || '⚕️'}</div>
                <div className="text-xs font-semibold leading-tight group-hover:text-teal-700 transition-colors" style={{ color: '#0A2540' }}>
                  {specialty}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHY MEDROLES */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold" style={{ color: '#0A2540' }}>Why Doctors Choose MedRoles</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: '🆓', title: 'Always Free for Doctors', desc: 'Browse, save, and apply to any job — completely free, forever. No hidden charges.' },
              { icon: '🌍', title: 'Global Opportunities', desc: 'Roles in USA, UK, UAE, Australia, Singapore, India and growing. One platform, worldwide reach.' },
              { icon: '💰', title: 'Transparent Salaries', desc: "Every listing shows the salary range upfront. No wasted time on jobs that don't match your expectations." },
            ].map((item) => (
              <div key={item.title} className="text-center p-6 rounded-2xl border border-gray-100 hover:shadow-md transition-shadow">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-base mb-2" style={{ color: '#0A2540' }}>{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-bold" style={{ color: '#0A2540' }}>Frequently Asked Questions</h2>
          </div>
          <div className="flex flex-col gap-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                <button
                  className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50 transition-colors"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="font-semibold text-sm" style={{ color: '#0A2540' }}>{faq.q}</span>
                  <ChevronDown size={16} className={`text-gray-400 transition-transform flex-shrink-0 ml-4 ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 text-sm text-gray-600 leading-relaxed border-t border-gray-50 pt-3">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FOR HOSPITALS */}
      <section
        style={{ background: 'linear-gradient(135deg, #0A2540 0%, #0d3560 100%)' }}
        className="py-14 px-4 text-white text-center"
      >
        <div className="max-w-2xl mx-auto">
          <h2 className="text-2xl font-bold mb-3">Are You a Hospital or Clinic?</h2>
          <p className="text-gray-300 text-sm mb-8">
            Post your job in minutes and reach thousands of qualified doctors worldwide. Just $299 per listing.
          </p>
          <Link
            href="/post-job"
            style={{ backgroundColor: '#00B4A6' }}
            className="inline-block px-10 py-4 rounded-xl text-white font-bold text-sm hover:opacity-90 transition-opacity"
          >
            Post a Job — $299
          </Link>
        </div>
      </section>
    </div>
  );
}
