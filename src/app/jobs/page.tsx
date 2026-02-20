'use client';

import { useState, useMemo, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { jobs } from '@/data/jobs';
import { SPECIALTIES, COUNTRIES, WORK_TYPES, EXPERIENCE_LEVELS } from '@/types';
import JobCard from '@/components/jobs/JobCard';

function JobsContent() {
  const searchParams = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [specialty, setSpecialty] = useState(searchParams.get('specialty') || '');
  const [country, setCountry] = useState(searchParams.get('country') || '');
  const [workType, setWorkType] = useState(searchParams.get('workType') || '');
  const [experience, setExperience] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    return jobs.filter((job) => {
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.hospital.toLowerCase().includes(q) ||
        job.location.city.toLowerCase().includes(q) ||
        job.location.country.toLowerCase().includes(q) ||
        job.specialty.toLowerCase().includes(q);
      const matchesSpecialty = !specialty || job.specialty === specialty;
      const matchesCountry = !country || job.location.country === country;
      const matchesWorkType = !workType || job.workType === workType;
      const matchesExperience = !experience || job.experience === experience;
      return matchesSearch && matchesSpecialty && matchesCountry && matchesWorkType && matchesExperience;
    });
  }, [search, specialty, country, workType, experience]);

  const clearFilters = () => {
    setSearch('');
    setSpecialty('');
    setCountry('');
    setWorkType('');
    setExperience('');
  };

  const hasFilters = search || specialty || country || workType || experience;

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#f8f9fa' }}>
      {/* Page header */}
      <div style={{ backgroundColor: '#0A2540' }} className="py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-white text-3xl font-bold mb-2">Medical Jobs</h1>
          <p className="text-gray-400 text-sm">{filtered.length} roles found — free to apply</p>

          {/* Search bar */}
          <div className="relative mt-5 max-w-2xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Search by job title, hospital, specialty, or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-xl text-gray-900 text-sm focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* ── SIDEBAR FILTERS ── */}
          <aside className="lg:w-64 flex-shrink-0">
            {/* Mobile filter toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center gap-2 mb-4 text-sm font-semibold px-4 py-2 rounded-lg border border-gray-200 bg-white"
              style={{ color: '#0A2540' }}
            >
              <SlidersHorizontal size={16} />
              {showFilters ? 'Hide Filters' : 'Show Filters'}
            </button>

            <div className={`${showFilters ? 'block' : 'hidden'} lg:block`}>
              <div className="bg-white rounded-2xl p-5 border border-gray-100 sticky top-20">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-bold text-sm" style={{ color: '#0A2540' }}>Filters</h2>
                  {hasFilters && (
                    <button
                      onClick={clearFilters}
                      className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1"
                    >
                      <X size={12} /> Clear all
                    </button>
                  )}
                </div>

                {/* Specialty */}
                <div className="mb-5">
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Specialty</label>
                  <select
                    value={specialty}
                    onChange={(e) => setSpecialty(e.target.value)}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-teal-400"
                    style={{ color: '#0A2540' }}
                  >
                    <option value="">All Specialties</option>
                    {SPECIALTIES.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                {/* Country */}
                <div className="mb-5">
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Country</label>
                  <select
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="w-full text-sm border border-gray-200 rounded-lg px-3 py-2 focus:outline-none focus:border-teal-400"
                    style={{ color: '#0A2540' }}
                  >
                    <option value="">All Countries</option>
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                {/* Work Type */}
                <div className="mb-5">
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Work Type</label>
                  <div className="flex flex-col gap-2">
                    {WORK_TYPES.map((wt) => (
                      <label key={wt} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="workType"
                          value={wt}
                          checked={workType === wt}
                          onChange={() => setWorkType(workType === wt ? '' : wt)}
                          className="accent-teal-500"
                        />
                        <span className="text-sm text-gray-700">{wt}</span>
                      </label>
                    ))}
                    {workType && (
                      <button onClick={() => setWorkType('')} className="text-xs text-left text-gray-400 hover:text-red-500 mt-1">
                        Clear
                      </button>
                    )}
                  </div>
                </div>

                {/* Experience */}
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Experience Level</label>
                  <div className="flex flex-col gap-2">
                    {EXPERIENCE_LEVELS.map((lvl) => (
                      <label key={lvl} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="radio"
                          name="experience"
                          value={lvl}
                          checked={experience === lvl}
                          onChange={() => setExperience(experience === lvl ? '' : lvl)}
                          className="accent-teal-500"
                        />
                        <span className="text-sm text-gray-700">{lvl}</span>
                      </label>
                    ))}
                    {experience && (
                      <button onClick={() => setExperience('')} className="text-xs text-left text-gray-400 hover:text-red-500 mt-1">
                        Clear
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* ── JOB LISTINGS ── */}
          <div className="flex-1">
            {/* Active filter chips */}
            {hasFilters && (
              <div className="flex flex-wrap gap-2 mb-4">
                {search && (
                  <span className="flex items-center gap-1 text-xs bg-teal-50 text-teal-700 px-3 py-1 rounded-full border border-teal-200">
                    "{search}" <button onClick={() => setSearch('')}><X size={10} /></button>
                  </span>
                )}
                {specialty && (
                  <span className="flex items-center gap-1 text-xs bg-teal-50 text-teal-700 px-3 py-1 rounded-full border border-teal-200">
                    {specialty} <button onClick={() => setSpecialty('')}><X size={10} /></button>
                  </span>
                )}
                {country && (
                  <span className="flex items-center gap-1 text-xs bg-teal-50 text-teal-700 px-3 py-1 rounded-full border border-teal-200">
                    {country} <button onClick={() => setCountry('')}><X size={10} /></button>
                  </span>
                )}
                {workType && (
                  <span className="flex items-center gap-1 text-xs bg-teal-50 text-teal-700 px-3 py-1 rounded-full border border-teal-200">
                    {workType} <button onClick={() => setWorkType('')}><X size={10} /></button>
                  </span>
                )}
                {experience && (
                  <span className="flex items-center gap-1 text-xs bg-teal-50 text-teal-700 px-3 py-1 rounded-full border border-teal-200">
                    {experience} <button onClick={() => setExperience('')}><X size={10} /></button>
                  </span>
                )}
              </div>
            )}

            <p className="text-sm text-gray-500 mb-4 font-medium">
              Showing <span style={{ color: '#0A2540' }} className="font-bold">{filtered.length}</span> jobs
            </p>

            {filtered.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="font-bold text-lg mb-2" style={{ color: '#0A2540' }}>No jobs found</h3>
                <p className="text-gray-500 text-sm mb-5">Try adjusting your filters or search term.</p>
                <button
                  onClick={clearFilters}
                  style={{ backgroundColor: '#00B4A6' }}
                  className="px-6 py-2 rounded-lg text-white text-sm font-semibold hover:opacity-90"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {filtered.map((job) => (
                  <JobCard key={job.id} job={job} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function JobsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-gray-500">Loading jobs...</div>}>
      <JobsContent />
    </Suspense>
  );
}
