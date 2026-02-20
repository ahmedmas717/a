import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

export const metadata = {
  title: 'About MedRoles | Medical Jobs for Doctors',
  description: 'Learn about MedRoles — the largest job board exclusively for doctors and medical professionals worldwide.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <div
        style={{ background: 'linear-gradient(135deg, #0A2540 0%, #0d3560 100%)' }}
        className="py-16 px-4 text-white text-center"
      >
        <div className="max-w-3xl mx-auto">
          <div
            className="inline-block text-xs font-semibold px-3 py-1 rounded-full mb-5 uppercase tracking-wider"
            style={{ backgroundColor: 'rgba(0,180,166,0.2)', color: '#00B4A6' }}
          >
            Our Mission
          </div>
          <h1 className="text-4xl font-extrabold mb-4">Built for Doctors. Paid by Hospitals.</h1>
          <p className="text-gray-300 text-base leading-relaxed max-w-2xl mx-auto">
            MedRoles is a dedicated medical job board that connects qualified doctors with the best hospitals and clinics worldwide — completely free for doctors, always.
          </p>
        </div>
      </div>

      {/* Mission statement */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <div
            className="rounded-3xl p-8 sm:p-12 text-center"
            style={{ backgroundColor: '#E6F7F6' }}
          >
            <div className="text-5xl mb-5">⚕️</div>
            <h2 className="text-2xl font-extrabold mb-4" style={{ color: '#0A2540' }}>Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              We believe every doctor should have frictionless access to the best career opportunities in the world — regardless of where they trained or where they want to work. At the same time, we help hospitals and clinics find exceptional talent without the six-figure fees of traditional medical recruitment agencies.
            </p>
            <p className="text-gray-600 leading-relaxed mt-4">
              Our model is simple: <strong>doctors always browse and apply for free</strong>. Employers pay a flat, transparent fee to list their vacancy. No commissions. No middlemen. No surprises.
            </p>
          </div>
        </div>
      </section>

      {/* For Doctors / For Hospitals */}
      <section className="py-16 px-4" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* For Doctors */}
            <div className="bg-white rounded-2xl p-8 border border-gray-100">
              <div className="text-4xl mb-4">👨‍⚕️</div>
              <h3 className="text-xl font-bold mb-3" style={{ color: '#0A2540' }}>For Doctors</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-5">
                Whether you are a newly qualified junior doctor looking for your first role, a seasoned consultant ready for your next challenge, or a specialist exploring international opportunities — MedRoles has you covered.
              </p>
              <ul className="space-y-3">
                {[
                  'Browse 1,200+ verified medical jobs',
                  'Filter by specialty, country, and work type',
                  'See salary ranges on every listing',
                  'Apply directly — no registration required',
                  'Get weekly job alerts by email',
                  'Explore locum and telemedicine roles',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-gray-700">
                    <CheckCircle size={16} className="flex-shrink-0 mt-0.5" style={{ color: '#00B4A6' }} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/jobs"
                style={{ backgroundColor: '#00B4A6' }}
                className="inline-block mt-6 px-6 py-2.5 rounded-xl text-white font-bold text-sm hover:opacity-90 transition-opacity"
              >
                Browse Jobs — Free
              </Link>
            </div>

            {/* For Hospitals */}
            <div className="bg-white rounded-2xl p-8 border border-gray-100">
              <div className="text-4xl mb-4">🏥</div>
              <h3 className="text-xl font-bold mb-3" style={{ color: '#0A2540' }}>For Hospitals & Clinics</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-5">
                Stop paying 15–25% placement fees to agencies. Post your vacancy directly to a targeted audience of verified medical professionals, at a fraction of the cost.
              </p>
              <ul className="space-y-3">
                {[
                  'Flat fee: just $299 per listing',
                  'Active for 30 days',
                  'Instant email alerts to matching doctors',
                  'Listed in specialty and country search',
                  'Featured on our homepage',
                  'Dedicated support team',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-gray-700">
                    <CheckCircle size={16} className="flex-shrink-0 mt-0.5" style={{ color: '#00B4A6' }} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/post-job"
                style={{ backgroundColor: '#0A2540' }}
                className="inline-block mt-6 px-6 py-2.5 rounded-xl text-white font-bold text-sm hover:opacity-90 transition-opacity"
              >
                Post a Job — $299
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-10" style={{ color: '#0A2540' }}>MedRoles by the Numbers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { number: '1,200+', label: 'Active Jobs' },
              { number: '500+', label: 'Partner Hospitals' },
              { number: '25+', label: 'Medical Specialties' },
              { number: '6', label: 'Countries Covered' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl p-6 border border-gray-100"
                style={{ backgroundColor: '#f8f9fa' }}
              >
                <div className="text-3xl font-extrabold mb-1" style={{ color: '#00B4A6' }}>{stat.number}</div>
                <div className="text-xs text-gray-500 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team / Values */}
      <section className="py-16 px-4" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4" style={{ color: '#0A2540' }}>Our Values</h2>
          <p className="text-gray-500 text-sm mb-10">Everything we build is guided by three simple principles.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: '🤝', title: 'Fairness', desc: 'Doctors should never pay to find work. We flip the traditional model.' },
              { icon: '🔍', title: 'Transparency', desc: 'Every job lists salary, location, and requirements upfront. No surprises.' },
              { icon: '🌍', title: 'Access', desc: 'Great medical careers should be accessible to doctors everywhere in the world.' },
            ].map((val) => (
              <div key={val.title} className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-md transition-shadow">
                <div className="text-4xl mb-3">{val.icon}</div>
                <h3 className="font-bold text-sm mb-2" style={{ color: '#0A2540' }}>{val.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{ background: 'linear-gradient(135deg, #0A2540 0%, #0d3560 100%)' }}
        className="py-14 px-4 text-white text-center"
      >
        <div className="max-w-xl mx-auto">
          <h2 className="text-2xl font-bold mb-3">Ready to find your next medical role?</h2>
          <p className="text-gray-400 text-sm mb-8">Join thousands of doctors already using MedRoles. Free, always.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/jobs"
              style={{ backgroundColor: '#00B4A6' }}
              className="px-8 py-3 rounded-xl text-white font-bold text-sm hover:opacity-90 transition-opacity"
            >
              Browse Jobs
            </Link>
            <Link
              href="/post-job"
              className="px-8 py-3 rounded-xl font-bold text-sm border-2 border-white text-white hover:bg-white/10 transition-colors"
            >
              Post a Job
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
