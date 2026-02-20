export interface Job {
  id: string;
  slug: string;
  title: string;
  hospital: string;
  hospitalLogo: string;
  location: {
    city: string;
    country: string;
  };
  specialty: string;
  workType: 'Full-time' | 'Part-time' | 'Locum' | 'Telemedicine';
  experience: 'Junior Doctor' | 'Resident' | 'Registrar' | 'Consultant' | 'Senior Consultant';
  salaryMin: number;
  salaryMax: number;
  currency: string;
  postedDaysAgo: number;
  description: string;
  requirements: string[];
  benefits: string[];
  contractLength: string;
  applyEmail: string;
}

export interface SalaryData {
  specialty: string;
  averageSalary: number;
  lowestSalary: number;
  highestSalary: number;
  jobCount: number;
  currency: string;
}

export const SPECIALTIES = [
  'General Practitioner',
  'Cardiologist',
  'Surgeon',
  'Orthopaedic Surgeon',
  'Neurologist',
  'Oncologist',
  'Paediatrician',
  'Psychiatrist',
  'Radiologist',
  'Emergency Medicine',
  'Anaesthesiologist',
  'Dermatologist',
  'Gynaecologist',
  'Ophthalmologist',
  'ENT Specialist',
  'Gastroenterologist',
  'Nephrologist',
  'Urologist',
  'Endocrinologist',
  'Pathologist',
  'ICU / Intensivist',
  'Locum Doctor',
  'Telemedicine Doctor',
  'Medical Director',
  'Resident / Junior Doctor',
] as const;

export const COUNTRIES = ['USA', 'UK', 'UAE', 'Australia', 'India', 'Singapore'] as const;

export const WORK_TYPES = ['Full-time', 'Part-time', 'Locum', 'Telemedicine'] as const;

export const EXPERIENCE_LEVELS = [
  'Junior Doctor',
  'Resident',
  'Registrar',
  'Consultant',
  'Senior Consultant',
] as const;
