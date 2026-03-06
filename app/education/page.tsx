'use client';

import { useState, useEffect } from 'react';
import Loader from '../components/Loader';

const SchoolIcon = () => (
  <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
  </svg>
);

const CodeIcon = () => (
  <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <polyline points="16 18 22 12 16 6" />
    <polyline points="8 6 2 12 8 18" />
  </svg>
);

const CertificateIcon = () => (
  <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M9 12l2 2 4-4" />
    <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
  </svg>
);

const AwardIcon = () => (
  <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
  </svg>
);

const BookIcon = () => (
  <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
    <path d="M8 7h8" />
    <path d="M8 11h8" />
  </svg>
);

const CalendarIcon = () => (
  <svg className="w-10 h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <path d="M16 2v4M8 2v4M3 10h18" />
  </svg>
);

const educationCards = [
  {
    id: 1,
    name: 'Main Academy High School',
    subtitle: 'High School Diploma',
    description: 'Completed my high school education at Main Academy. Focused on core subjects and built a strong foundation for further studies and career growth.',
    icon: SchoolIcon,
  },
  {
    id: 2,
    name: 'Professional Track — Web Development',
    subtitle: 'Ongoing',
    description: 'Enrolled in professional web development courses covering HTML, CSS, JavaScript, and modern frameworks. Building practical projects and learning industry-relevant skills.',
    icon: CodeIcon,
  },
  {
    id: 3,
    name: 'Certificates & Online Courses',
    subtitle: 'Additional learning',
    description: 'Completed online courses and certifications to strengthen skills. Continuously learning through platforms and structured programs in web technologies.',
    icon: CertificateIcon,
  },
  {
    id: 4,
    name: 'Achievements & Awards',
    subtitle: 'Recognition',
    description: 'Academic honors, project awards, and recognition for consistent performance. Active participation in school and course activities.',
    icon: AwardIcon,
  },
  {
    id: 5,
    name: 'Key Coursework & Skills',
    subtitle: 'What I learned',
    description: 'Core subjects: Mathematics, Science, Computer Basics. Web focus: HTML, CSS, JavaScript, responsive design, version control, and problem-solving.',
    icon: BookIcon,
  },
  {
    id: 6,
    name: 'Workshops & Training',
    subtitle: 'Hands-on experience',
    description: 'Attended workshops and training sessions on web development, UI/UX basics, and project building. Gained practical exposure alongside theory.',
    icon: CalendarIcon,
  },
];

export default function Education() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-gray-900 pt-24 px-6">
      <div className="max-w-5xl mx-auto py-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white text-center uppercase tracking-wide mb-2">
          Education
        </h1>
        <div className="w-20 h-1 bg-pink-500 mx-auto mb-10" aria-hidden />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {educationCards.map((card) => {
            const IconComponent = card.icon;
            return (
              <div
                key={card.id}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 shadow-lg hover:bg-white/10 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 text-purple-400">
                    <IconComponent />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">{card.name}</h2>
                    {card.subtitle && (
                      <p className="text-xs text-gray-400">{card.subtitle}</p>
                    )}
                  </div>
                </div>
                <p className="text-white/90 text-sm leading-relaxed">{card.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
