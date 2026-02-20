import { TrendingUp, DollarSign, Briefcase } from 'lucide-react';
import { salaryData } from '@/data/jobs';
import Link from 'next/link';

export const metadata = {
  title: 'Doctor Salary Insights | MedRoles',
  description: 'View average salaries for doctors by specialty. Transparent salary data for medical professionals worldwide.',
};

export default function SalariesPage() {
  const sorted = [...salaryData].sort((a, b) => b.averageSalary - a.averageSalary);

  const topEarner = sorted[0];
  const avgAll = Math.round(sorted.reduce((acc, s) => acc + s.averageSalary, 0) / sorted.length);
  const totalJobs = sorted.reduce((acc, s) => acc + s.jobCount, 0);

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f8f9fa' }}>
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #0A2540 0%, #0d3560 100%)' }} className="py-14 px-4 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-4xl font-extrabold mb-3">Doctor Salary Insights</h1>
          <p className="text-gray-300 text-sm max-w-xl mx-auto">
            Transparent, up-to-date salary data for medical professionals. All figures shown in USD equivalent for easy comparison.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10 max-w-2xl mx-auto">
            <div className="bg-white/10 rounded-2xl p-5">
              <div className="text-3xl font-extrabold" style={{ color: '#00B4A6' }}>
                ${avgAll.toLocaleString()}
              </div>
              <div className="text-xs text-gray-400 mt-1">Average Across Specialties</div>
            </div>
            <div className="bg-white/10 rounded-2xl p-5">
              <div className="text-3xl font-extrabold" style={{ color: '#00B4A6' }}>
                ${topEarner.averageSalary.toLocaleString()}
              </div>
              <div className="text-xs text-gray-400 mt-1">Top Earning Specialty</div>
            </div>
            <div className="bg-white/10 rounded-2xl p-5">
              <div className="text-3xl font-extrabold" style={{ color: '#00B4A6' }}>
                {totalJobs.toLocaleString()}+
              </div>
              <div className="text-xs text-gray-400 mt-1">Active Listings Analysed</div>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-bold text-base" style={{ color: '#0A2540' }}>
              Salary by Specialty <span className="text-gray-400 font-normal text-xs">(USD equivalent)</span>
            </h2>
            <span className="text-xs text-gray-400">{sorted.length} specialties</span>
          </div>

          {/* Desktop table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100" style={{ backgroundColor: '#f8f9fa' }}>
                  <th className="text-left px-6 py-3 font-semibold text-xs text-gray-500 uppercase tracking-wider">Specialty</th>
                  <th className="text-right px-4 py-3 font-semibold text-xs text-gray-500 uppercase tracking-wider">Average</th>
                  <th className="text-right px-4 py-3 font-semibold text-xs text-gray-500 uppercase tracking-wider hidden sm:table-cell">Lowest</th>
                  <th className="text-right px-4 py-3 font-semibold text-xs text-gray-500 uppercase tracking-wider hidden sm:table-cell">Highest</th>
                  <th className="text-right px-6 py-3 font-semibold text-xs text-gray-500 uppercase tracking-wider">Jobs</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((row, i) => (
                  <tr
                    key={row.specialty}
                    className="border-b border-gray-50 hover:bg-teal-50/30 transition-colors"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span
                          className="text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center text-white flex-shrink-0"
                          style={{ backgroundColor: i < 3 ? '#00B4A6' : '#cbd5e1' }}
                        >
                          {i + 1}
                        </span>
                        <Link
                          href={`/jobs?specialty=${encodeURIComponent(row.specialty)}`}
                          className="font-semibold hover:underline"
                          style={{ color: '#0A2540' }}
                        >
                          {row.specialty}
                        </Link>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-right font-bold" style={{ color: '#00B4A6' }}>
                      ${row.averageSalary.toLocaleString()}
                    </td>
                    <td className="px-4 py-4 text-right text-gray-500 hidden sm:table-cell">
                      ${row.lowestSalary.toLocaleString()}
                    </td>
                    <td className="px-4 py-4 text-right text-gray-500 hidden sm:table-cell">
                      ${row.highestSalary.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        href={`/jobs?specialty=${encodeURIComponent(row.specialty)}`}
                        className="text-xs font-semibold px-3 py-1 rounded-full hover:opacity-80 transition-opacity"
                        style={{ backgroundColor: '#E6F7F6', color: '#00B4A6' }}
                      >
                        {row.jobCount} jobs
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="text-xs text-gray-400 mt-6 text-center leading-relaxed">
          Salary data shown as approximate USD equivalents for comparison purposes. Actual salaries vary by country, institution, and experience.
          Figures based on current MedRoles listings and publicly available data.
        </p>

        {/* CTA */}
        <div className="mt-10 text-center">
          <Link
            href="/jobs"
            style={{ backgroundColor: '#00B4A6' }}
            className="inline-block px-8 py-3 rounded-xl text-white font-bold text-sm hover:opacity-90 transition-opacity"
          >
            Browse Open Roles
          </Link>
        </div>
      </div>
    </div>
  );
}
