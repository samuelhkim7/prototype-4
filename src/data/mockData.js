import { subDays, addDays } from 'date-fns';

// Status types: applied, phone-screen, technical, onsite, offer, rejected
export const statusColors = {
  applied: '#94a3b8',
  'phone-screen': '#60a5fa',
  technical: '#a78bfa',
  onsite: '#f59e0b',
  offer: '#10b981',
  rejected: '#ef4444',
};

const today = new Date();

export const mockApplications = [
  // Past applications (15 total over past 2 months)
  {
    id: 1,
    company: 'TechCorp',
    role: 'Senior Frontend Developer',
    applicationDate: subDays(today, 58),
    status: 'rejected',
    salary: '$120k - $150k',
  },
  {
    id: 2,
    company: 'DataFlow Inc',
    role: 'Full Stack Engineer',
    applicationDate: subDays(today, 55),
    status: 'phone-screen',
    salary: '$130k - $160k',
    interviewDate: addDays(today, 3),
  },
  {
    id: 3,
    company: 'CloudScale',
    role: 'React Developer',
    applicationDate: subDays(today, 52),
    status: 'rejected',
    salary: '$110k - $140k',
  },
  {
    id: 4,
    company: 'FinTech Solutions',
    role: 'Software Engineer',
    applicationDate: subDays(today, 48),
    status: 'technical',
    salary: '$140k - $170k',
    interviewDate: addDays(today, 5),
  },
  {
    id: 5,
    company: 'StartupHub',
    role: 'Lead Developer',
    applicationDate: subDays(today, 45),
    status: 'applied',
    salary: '$125k - $155k',
  },
  {
    id: 6,
    company: 'MegaCorp',
    role: 'Frontend Architect',
    applicationDate: subDays(today, 42),
    status: 'onsite',
    salary: '$150k - $180k',
    interviewDate: addDays(today, 7),
  },
  {
    id: 7,
    company: 'AI Innovations',
    role: 'UI Engineer',
    applicationDate: subDays(today, 38),
    status: 'phone-screen',
    salary: '$115k - $145k',
  },
  {
    id: 8,
    company: 'DevTools Co',
    role: 'Senior Developer',
    applicationDate: subDays(today, 35),
    status: 'rejected',
    salary: '$130k - $160k',
  },
  {
    id: 9,
    company: 'WebScale',
    role: 'JavaScript Engineer',
    applicationDate: subDays(today, 30),
    status: 'applied',
    salary: '$120k - $150k',
  },
  {
    id: 10,
    company: 'Platform9',
    role: 'Senior Frontend Engineer',
    applicationDate: subDays(today, 28),
    status: 'technical',
    salary: '$135k - $165k',
  },
  {
    id: 11,
    company: 'CodeCraft',
    role: 'React Native Developer',
    applicationDate: subDays(today, 24),
    status: 'phone-screen',
    salary: '$125k - $155k',
  },
  {
    id: 12,
    company: 'TechWave',
    role: 'Full Stack Developer',
    applicationDate: subDays(today, 20),
    status: 'applied',
    salary: '$130k - $160k',
  },
  {
    id: 13,
    company: 'InnovateLabs',
    role: 'Frontend Lead',
    applicationDate: subDays(today, 16),
    status: 'offer',
    salary: '$145k - $175k',
    offerDeadline: addDays(today, 10),
  },
  {
    id: 14,
    company: 'ByteSize',
    role: 'Software Developer',
    applicationDate: subDays(today, 12),
    status: 'technical',
    salary: '$118k - $148k',
  },
  {
    id: 15,
    company: 'NextGen Tech',
    role: 'Senior Engineer',
    applicationDate: subDays(today, 8),
    status: 'applied',
    salary: '$140k - $170k',
  },
  {
    id: 16,
    company: 'Growth Startup',
    role: 'Frontend Developer',
    applicationDate: subDays(today, 5),
    status: 'applied',
    salary: '$110k - $140k',
  },
  {
    id: 17,
    company: 'Enterprise Solutions',
    role: 'Principal Engineer',
    applicationDate: subDays(today, 3),
    status: 'applied',
    salary: '$160k - $190k',
  },
  {
    id: 18,
    company: 'Digital Ventures',
    role: 'Software Engineer',
    applicationDate: subDays(today, 1),
    status: 'applied',
    salary: '$125k - $155k',
  },
];

export const getStatusLabel = (status) => {
  const labels = {
    applied: 'Applied',
    'phone-screen': 'Phone Screen',
    technical: 'Technical',
    onsite: 'Onsite',
    offer: 'Offer',
    rejected: 'Rejected',
  };
  return labels[status] || status;
};

export const getUpcomingInterviews = () => {
  return mockApplications
    .filter(app => app.interviewDate && app.interviewDate >= today)
    .sort((a, b) => a.interviewDate - b.interviewDate);
};

export const getOfferDeadlines = () => {
  return mockApplications
    .filter(app => app.offerDeadline && app.offerDeadline >= today)
    .sort((a, b) => a.offerDeadline - b.offerDeadline);
};
