import { notFound } from 'next/navigation';
import Link from 'next/link';
import { MapPin, Briefcase, Clock, DollarSign, Globe, CheckCircle, ArrowLeft } from 'lucide-react';
import { jobs } from '@/data/jobs';
import { formatSalary } from '@/components/jobs/JobCard';
import JobCard from '@/components/jobs/JobCard';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return jobs.map((job) => ({ slug: job.slug }));
}

export default async function JobPage({ params }: PageProps) {
  const { slug } = await params;
  const job = jobs.find((j) => j.slug === slug);
  if (!job) notFound();

  const similarJobs = jobs
    .filter((j) => j.id !== job.id && (j.specialty === job.specialty || j.location.country === job.location.country))
    .slice(0, 3);

  const workTypeBadgeColor: Record<string, string> = {
    'Full-time': 'bg-blue-100 text-blue-700',
    'Part-time': 'bg-purple-100 text-purple-700',
    Locum: 'bg-orange-100 text-orange-700',
    Telemedicine: 'bg-green-100 text-green-700',
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f8f9fa' }}>
      {/* Back button */}
      <div style={{ backgroundColor: '#0A2540' }} className="py-4 px-4">
        <div className="max-w-7xl mx-auto">
          <Link href="/jobs" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-sm">
            <ArrowLeft size={16} /> Back to all jobs
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* ── MAIN CONTENT ── */}
          <div className="flex-1">
            {/* Job header card */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 mb-6">
              <div className="flex items-start gap-5">
                <div
                  className="w-16 h-16 rounded-xl flex items-center justify-center text-white font-bold text-xl flex-shrink-0"
                  style={{ backgroundColor: '#0A2540' }}
                >
                  {job.hospital.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap gap-2 items-center mb-1">
                    <h1 className="text-2xl font-extrabold" style={{ color: '#0A2540' }}>{job.title}</h1>
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${workTypeBadgeColor[job.workType]}`}>
                      {job.workType}
                    </span>
                  </div>
                  <p className="font-semibold text-base mb-3" style={{ color: '#00B4A6' }}>{job.hospital}</p>

                  <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-500">
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} style={{ color: '#00B4A6' }} />
                      {job.location.city}, {job.location.country}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <DollarSign size={14} style={{ color: '#00B4A6' }} />
                      {formatSalary(job)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Briefcase size={14} style={{ color: '#00B4A6' }} />
                      {job.specialty}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={14} style={{ color: '#00B4A6' }} />
                      Posted {job.postedDaysAgo === 0 ? 'today' : `${job.postedDaysAgo} days ago`}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex flex-col sm:flex-row gap-3">
                <a
                  href={`mailto:${job.applyEmail}?subject=Application for ${job.title} at ${job.hospital}`}
                  style={{ backgroundColor: '#00B4A6' }}
                  className="flex-1 sm:flex-none px-8 py-3 rounded-xl text-white font-bold text-sm hover:opacity-90 transition-opacity text-center"
                >
                  Apply Now — Free
                </a>
                <Link
                  href="/jobs"
                  className="flex-1 sm:flex-none px-8 py-3 rounded-xl font-bold text-sm border-2 text-center hover:bg-gray-50 transition-colors"
                  style={{ borderColor: '#0A2540', color: '#0A2540' }}
                >
                  Browse Similar Jobs
                </Link>
              </div>
            </div>

            {/* Job description */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 mb-6">
              <h2 className="font-bold text-lg mb-4" style={{ color: '#0A2540' }}>About This Role</h2>
              <div className="text-sm text-gray-600 leading-relaxed space-y-4">
                {job.description.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>

            {/* Requirements */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 mb-6">
              <h2 className="font-bold text-lg mb-4" style={{ color: '#0A2540' }}>Requirements</h2>
              <ul className="space-y-3">
                {job.requirements.map((req, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                    <CheckCircle size={16} className="flex-shrink-0 mt-0.5" style={{ color: '#00B4A6' }} />
                    {req}
                  </li>
                ))}
              </ul>
            </div>

            {/* Benefits */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 mb-8">
              <h2 className="font-bold text-lg mb-4" style={{ color: '#0A2540' }}>Benefits & Compensation</h2>
              <ul className="space-y-3">
                {job.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="text-green-500 mt-0.5">✓</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            {/* Similar Jobs */}
            {similarJobs.length > 0 && (
              <div>
                <h2 className="font-bold text-xl mb-4" style={{ color: '#0A2540' }}>Similar Jobs</h2>
                <div className="flex flex-col gap-4">
                  {similarJobs.map((j) => (
                    <JobCard key={j.id} job={j} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ── SIDEBAR ── */}
          <aside className="lg:w-80 flex-shrink-0">
            {/* Hospital info */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 mb-6 sticky top-20">
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold"
                  style={{ backgroundColor: '#0A2540' }}
                >
                  {job.hospital.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-sm" style={{ color: '#0A2540' }}>{job.hospital}</h3>
                  <p className="text-xs text-gray-500">{job.location.city}, {job.location.country}</p>
                </div>
              </div>

              <div className="space-y-3 mb-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Specialty</span>
                  <span className="font-semibold text-right" style={{ color: '#0A2540' }}>{job.specialty}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Work Type</span>
                  <span className="font-semibold" style={{ color: '#0A2540' }}>{job.workType}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Experience</span>
                  <span className="font-semibold text-right" style={{ color: '#0A2540' }}>{job.experience}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Contract</span>
                  <span className="font-semibold" style={{ color: '#0A2540' }}>{job.contractLength}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Salary</span>
                  <span className="font-semibold text-right" style={{ color: '#00B4A6' }}>{formatSalary(job)}</span>
                </div>
              </div>

              <a
                href={`mailto:${job.applyEmail}?subject=Application for ${job.title} at ${job.hospital}`}
                style={{ backgroundColor: '#00B4A6' }}
                className="block w-full text-center py-3 rounded-xl text-white font-bold text-sm hover:opacity-90 transition-opacity"
              >
                Apply Now — Free
              </a>

              <p className="text-center text-xs text-gray-400 mt-3">
                Applying is free for doctors. Always.
              </p>
            </div>

            {/* Job alert promo */}
            <div
              style={{ backgroundColor: '#0A2540' }}
              className="rounded-2xl p-5 text-white text-center"
            >
              <div className="text-2xl mb-2">🔔</div>
              <h4 className="font-bold text-sm mb-2">Get similar job alerts</h4>
              <p className="text-xs text-gray-400 mb-4">Be the first to know when new {job.specialty} roles are posted.</p>
              <Link
                href="/#signup"
                style={{ backgroundColor: '#00B4A6' }}
                className="block py-2.5 rounded-xl text-white font-semibold text-xs hover:opacity-90 transition-opacity"
              >
                Set Up Alerts — Free
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
