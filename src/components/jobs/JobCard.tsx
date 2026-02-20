import Link from 'next/link';
import { MapPin, Clock, Briefcase, DollarSign } from 'lucide-react';
import { Job } from '@/types';

interface JobCardProps {
  job: Job;
}

function formatSalary(job: Job): string {
  const { salaryMin, salaryMax, currency, workType } = job;

  const symbol: Record<string, string> = {
    USD: '$',
    GBP: '£',
    AUD: 'A$',
    AED: 'AED ',
    INR: '₹',
    SGD: 'S$',
  };

  const sym = symbol[currency] || currency + ' ';

  // Locum rates are daily
  if (workType === 'Locum' && salaryMax < 10000) {
    return `${sym}${salaryMin.toLocaleString()}–${sym}${salaryMax.toLocaleString()}/day`;
  }

  // Large numbers – format in K or M (for INR)
  if (salaryMin >= 1000000) {
    const minM = (salaryMin / 100000).toFixed(0);
    const maxM = (salaryMax / 100000).toFixed(0);
    return `${sym}${minM}–${maxM} Lakh/yr`;
  }
  if (salaryMin >= 100000) {
    const minK = Math.round(salaryMin / 1000);
    const maxK = Math.round(salaryMax / 1000);
    return `${sym}${minK}K–${sym}${maxK}K/yr`;
  }

  return `${sym}${salaryMin.toLocaleString()}–${sym}${salaryMax.toLocaleString()}/yr`;
}

const workTypeBadgeColor: Record<string, string> = {
  'Full-time': 'bg-blue-100 text-blue-700',
  'Part-time': 'bg-purple-100 text-purple-700',
  'Locum': 'bg-orange-100 text-orange-700',
  'Telemedicine': 'bg-green-100 text-green-700',
};

export default function JobCard({ job }: JobCardProps) {
  return (
    <Link
      href={`/job/${job.slug}`}
      className="block bg-white rounded-xl border border-gray-200 p-5 hover:shadow-lg hover:border-teal-300 transition-all duration-200 group"
      style={{ borderColor: '#e2e8f0' }}
    >
      <div className="flex items-start gap-4">
        {/* Hospital logo placeholder */}
        <div
          className="w-14 h-14 rounded-lg flex-shrink-0 flex items-center justify-center text-white font-bold text-lg"
          style={{ backgroundColor: '#0A2540' }}
        >
          {job.hospital.charAt(0)}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 flex-wrap">
            <h3
              className="font-semibold text-gray-900 text-base group-hover:text-teal-700 transition-colors"
              style={{ color: '#1a1a2e' }}
            >
              {job.title}
            </h3>
            <span
              className={`text-xs font-medium px-2.5 py-1 rounded-full flex-shrink-0 ${workTypeBadgeColor[job.workType]}`}
            >
              {job.workType}
            </span>
          </div>

          <p className="text-sm font-medium mt-0.5" style={{ color: '#0A2540' }}>
            {job.hospital}
          </p>

          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <MapPin size={12} />
              {job.location.city}, {job.location.country}
            </span>
            <span className="flex items-center gap-1">
              <DollarSign size={12} />
              {formatSalary(job)}
            </span>
            <span className="flex items-center gap-1">
              <Briefcase size={12} />
              {job.specialty}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={12} />
              {job.postedDaysAgo === 0
                ? 'Today'
                : job.postedDaysAgo === 1
                ? '1 day ago'
                : `${job.postedDaysAgo} days ago`}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

export { formatSalary };
