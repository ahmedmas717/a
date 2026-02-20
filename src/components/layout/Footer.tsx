import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#0A2540' }} className="text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div
                style={{ backgroundColor: '#00B4A6' }}
                className="w-8 h-8 rounded-md flex items-center justify-center text-white font-bold"
              >
                ✚
              </div>
              <span className="text-white font-bold text-xl">
                Med<span style={{ color: '#00B4A6' }}>Roles</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
              The world&apos;s largest job board exclusively for doctors and medical professionals. Connecting talent with opportunity since 2024.
            </p>
            <p className="text-xs text-gray-500 mt-4">
              Doctors browse and apply for <span className="text-green-400 font-semibold">FREE</span>. Hospitals pay to list jobs.
            </p>
          </div>

          {/* For Doctors */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">For Doctors</h4>
            <ul className="space-y-2">
              <li><Link href="/jobs" className="text-gray-400 hover:text-white text-sm transition-colors">Browse Jobs</Link></li>
              <li><Link href="/salaries" className="text-gray-400 hover:text-white text-sm transition-colors">Salary Insights</Link></li>
              <li><Link href="/jobs?workType=Telemedicine" className="text-gray-400 hover:text-white text-sm transition-colors">Telemedicine Jobs</Link></li>
              <li><Link href="/jobs?workType=Locum" className="text-gray-400 hover:text-white text-sm transition-colors">Locum Jobs</Link></li>
            </ul>
          </div>

          {/* For Hospitals */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">For Hospitals</h4>
            <ul className="space-y-2">
              <li><Link href="/post-job" className="text-gray-400 hover:text-white text-sm transition-colors">Post a Job</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-white text-sm transition-colors">Why MedRoles?</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-white text-sm transition-colors">Pricing</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-white text-sm transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} MedRoles. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/about" className="text-xs text-gray-500 hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/about" className="text-xs text-gray-500 hover:text-white transition-colors">Terms of Service</Link>
            <Link href="/about" className="text-xs text-gray-500 hover:text-white transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
