import React, { useState } from 'react';
import { Eye, ShieldAlert, Award, Compass, Heart, Users } from 'lucide-react';
import { contactInfo } from '../data/contactInfo';
import { useApi, uploadsUrl } from '../hooks/useApi';

// Fallback board members if database is empty
const boardMembers = [
  {
    name: 'Mr. Sajjad ur Rehman Rai',
    title: 'V. Chairman',
    bio: 'As a proud founding member of People Welfare Organization (PWO), I have had the privilege of witnessing and contributing to the organization\'s journey from its inception to its continued growth and impact. It is my privilege to serve as the President of People Welfare Organization (PWO) and contribute to our shared vision of building stronger, healthier, and more resilient communities.',
    photo: null,
  },
  {
    name: 'Ms. Tahsina Latif',
    title: 'Director Health Care',
    bio: 'As a healthcare professional and a Director of PHarmacy, I have witnessed first-hand the devastation of limited access to healthcare services, inadequate resources, and a lack of public awareness. Throughout my professional career, I have seen many lives affected—and, in some cases, lost—due to preventable circumstances. These experiences inspired me to become a founding member of People Welfare Organization (PWO) and contribute to its vision of building healthier, stronger, and more informed communities.',
    photo: null,
  },
  {
    name: 'Miss Memuna Wali Muhammad',
    title: 'Director Finance',
    bio: 'As a founding member and Director Finance of People Welfare Organization (PWO), I have had the privilege to contribute my professional expertise and fulfill my social responsibility by supporting initiatives that create meaningful and lasting impact. As a financial consultant, I firmly believe that accountability and credibility of any organization depend on its commitment to accountability, transparency, and responsible financial management. Strong financial governance is the foundation upon which trust is built and long-term success is achieved.',
    photo: null,
  },
  {
    name: 'Mr. Saleem Raza Mehr',
    title: 'President',
    bio: 'As a proud founding member and Senior Vice President of People Welfare Organization (PWO), I have had the privilege of being part of our journey from its very beginning. What started as a shared vision to serve humanity has evolved into a collective movement dedicated to creating meaningful and sustainable change. I firmly believe that true leadership begins with active community engagement.',
    photo: null,
  },
  {
    name: 'Mr. Syed Salman Rizvi',
    title: 'Manager',
    bio: 'As a proud founding member and Senior Vice President of People Welfare Organization (PWO), I have had to do the privilege of being part of our journey from its very beginning. What started as a shared vision to serve humanity has evolved into a collective movement dedicated to creating meaningful and sustainable change. I firmly believe that true leadership begins with active community engagement. Since the inception of PWO, I have remained closely connected with the communities we serve, working voluntarily in the field to understand their needs, challenges, and aspirations firsthand. This ground-level work enables us to design initiatives that are relevant, impactful, and responsive.',
    photo: null,
  },
];

function TeamCard({ member }) {
  const [showBio, setShowBio] = useState(false);
  const name = member.FullName || member.name || '';
  const designation = member.Designation || member.title || '';
  const bio = member.Bio || member.bio || '';
  const image = member.Image ? uploadsUrl(member.Image) : (member.photo || null);

  const initials = name
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      className="relative rounded-2xl overflow-hidden shadow-lg group cursor-pointer select-none border border-slate-100"
      style={{ aspectRatio: '3/4' }}
      onClick={() => setShowBio((v) => !v)}
    >
      {/* Photo or Initials Placeholder */}
      {image ? (
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-brand-green/20 via-slate-100 to-brand-green/10 flex items-center justify-center">
          <span className="text-5xl font-extrabold text-brand-green/30 select-none">
            {initials}
          </span>
        </div>
      )}

      {/* Bottom name bar — always visible */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm px-3 py-2.5 border-t border-slate-100 z-10 text-center">
        <p className="font-extrabold text-slate-800 text-xs leading-tight">{name}</p>
        <span className="text-brand-green text-[10px] font-bold uppercase tracking-wider">
          {designation}
        </span>
      </div>

      {/* Eye icon hint — visible when NOT showing bio */}
      <div
        className={`absolute top-3 right-3 z-20 bg-white/80 backdrop-blur-sm rounded-full p-1.5 shadow transition-all duration-300 ${showBio ? 'opacity-0 scale-75' : 'opacity-100 scale-100'
          }`}
      >
        <Eye size={14} className="text-brand-green" />
      </div>

      {/* Bio Overlay */}
      <div
        className={`absolute inset-0 z-30 flex flex-col justify-end transition-all duration-400 ${showBio ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
      >
        {/* Gradient backdrop */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-green-dark/95 via-brand-green/85 to-brand-green/40" />

        {/* Bio text */}
        <div className="relative z-10 p-4 pb-14 max-h-full overflow-y-auto">
          <p className="text-white font-bold text-xs mb-1">{name}</p>
          <p className="text-brand-orange text-[10px] font-bold uppercase tracking-wider mb-2">
            {designation}
          </p>
          <p className="text-white/90 text-[10px] leading-relaxed line-clamp-[12]">
            {bio}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function AboutUs() {
  const { data: dbEmployees } = useApi('/public/employees');

  const chairman = React.useMemo(() => {
    if (!dbEmployees || dbEmployees.length === 0) {
      return {
        name: 'Mr. Fawad Ur Rehman',
        title: 'Founder & Chairman',
        bio: `"At the core of the People Welfare Organization is a very simple belief: serving humanity is a direct expression of our shared values. In a country as diverse and dynamic as Pakistan, socio-economic challenges are deep, yet the power of collective compassion is infinite.\n\nThrough programs like Aqua Care and Qasb-e-Hunar, we have witnessed communities transform. We remain dedicated to running this organization with absolute financial transparency and localized accountability, ensuring every rupee you transfer reaches those in need. I invite you to join us as a donor, partner, or volunteer."`,
        photo: null
      };
    }
    const found = dbEmployees.find(emp => emp.IsChairman === 1 || (emp.Designation || '').toLowerCase().includes('chairman'));
    if (found) {
      return {
        name: found.FullName,
        title: found.Designation,
        bio: found.Bio || '',
        photo: found.Image ? uploadsUrl(found.Image) : null
      };
    }
    return {
      name: 'Mr. Fawad Ur Rehman',
      title: 'Founder & Chairman',
      bio: `"As Founder / Chairman of PWO, I am honored to lead a dedicated team of 
professionals, volunteers, and partners who share a common purpose: to  erve 
humanity with integrity, transparency, and compassion. We are committed to 
ensuring that every contribution entrusted to us creates measurable impact and 
reaches those who need it most.
When I first witnessed the struggles of people living without access to basic
healthcare, clean drinking water, education, and essential support services, I 
felt a profound responsibility to make a meaningful difference. The hardships 
faced by vulnerable individuals and families became the inspiration behind the 
establishment of People Welfare Organization (PWO).
What started as a personal vision has grown into a shared mission driven by a 
dedicated team of professionals, volunteers, partners, and supporters who are 
united by compassion and a commitment to social change. Together, we work to 
improve lives through healthcare initiatives, access to clean drinking water, 
educational support, financial assistance, and emergency relief for those who 
need it most. 
At PWO, we believe that meaningful change requires more than goodwill it 
demands transparency, accountability, collaboration, and sustainable action.
We are committed to ensuring that every contribution entrusted to us creates
measurable impact and reaches the communities we serve with integrity and
responsibility."`,
      photo: null
    };
  }, [dbEmployees]);

  const executives = React.useMemo(() => {
    if (!dbEmployees || dbEmployees.length === 0) {
      return boardMembers;
    }
    return dbEmployees.filter(emp => {
      const isChairman = emp.IsChairman === 1;
      const desig = (emp.Designation || '').toLowerCase().trim();
      // Only exclude if IsChairman flag is set OR designation is exactly "chairman" / "founder & chairman"
      // Do NOT exclude "vice chairman" etc.
      const isChairmanRole = desig === 'chairman' || desig === 'founder & chairman' || desig === 'founder and chairman';
      return !(isChairman || isChairmanRole);
    });

  }, [dbEmployees]);

  const initialsFR = chairman.name
    .split(' ')
    .filter(Boolean)
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="flex flex-col">

      {/* Page Header Banner */}
      <section className="bg-gradient-to-r from-brand-green-dark to-brand-green text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase">About PWO</h1>
          <p className="text-slate-200 text-xs md:text-sm mt-3 max-w-xl mx-auto leading-relaxed">
            People Welfare Organization (PWO) is a non-profit and charitable
            organization dedicated to improving the quality of life for underprivileged and
            vulnerable communities through sustainable, inclusive, and impact-driven
            welfare initiatives.
            PWO is licensed under Section 42 of the Companies Act, 2017 by the
            Securities and Exchange Commission of Pakistan (SECP) and was formally
            incorporated on March 2025. The organization is also registered with the
            Federal Board of Revenue (FBR) for tax compliance purposes and holds
            provisional registration with the Punjab Charity Commission (PCC), ensuring
            that its operations are conducted in accordance with applicable legal and
            regulatory requirements.
          </p>
        </div>
      </section>

      {/* Vision & Mission Row */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Mission Card */}
          <div className="glass-card p-8 flex flex-col gap-4 border-t-4 border-brand-green">
            <div className="bg-brand-green/10 text-brand-green p-3 rounded-full w-12 h-12 flex items-center justify-center">
              <Compass size={24} />
            </div>
            <h2 className="text-xl font-extrabold text-slate-800 uppercase tracking-tight">Our Mission</h2>
            <p className="text-slate-655 text-xs md:text-sm leading-relaxed">
              To transform lives and build resilient communities through
              compassionate action, sustainable development, and equal
              opportunities for all.
            </p>
          </div>

          {/* Vision Card */}
          <div className="glass-card p-8 flex flex-col gap-4 border-t-4 border-brand-orange">
            <div className="bg-brand-orange/10 text-brand-orange p-3 rounded-full w-12 h-12 flex items-center justify-center">
              <Eye size={24} />
            </div>
            <h2 className="text-xl font-extrabold text-slate-800 uppercase tracking-tight">Our Vision</h2>
            <p className="text-slate-655 text-xs md:text-sm leading-relaxed">
              Empowering Lives Through People Welfare, Beacuse Every life
              matters and every act of kindness can create hope.
            </p>
          </div>

        </div>
      </section>

      {/* Chairman Message */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 bg-white border border-slate-100 rounded-3xl p-8 md:p-12 shadow-xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center">

          {/* Avatar side */}
          <div className="md:col-span-4 flex flex-col items-center text-center">
            <div className="w-40 h-40 rounded-full border-4 border-brand-green/20 overflow-hidden mb-4 shadow-lg bg-slate-100 flex items-center justify-center">
              {chairman.photo ? (
                <img src={chairman.photo} alt={chairman.name} className="w-full h-full object-cover object-top" />
              ) : (
                <Users size={64} className="text-slate-350" />
              )}
            </div>
            <h3 className="font-extrabold text-slate-800 text-sm">{chairman.name}</h3>
            <span className="text-brand-green text-[10px] font-bold uppercase tracking-wider">
              {chairman.title}
            </span>
          </div>

          {/* Message Text */}
          <div className="md:col-span-8 flex flex-col gap-4 border-t md:border-t-0 md:border-l border-slate-100 pt-6 md:pt-0 md:pl-8">
            <h2 className="text-xl font-extrabold text-slate-855 tracking-tight uppercase">
              Chairman's Message
            </h2>
            <div className="text-slate-600 text-xs md:text-sm leading-relaxed flex flex-col gap-3 whitespace-pre-line">
              {chairman.bio}
            </div>
          </div>

        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight uppercase">
              Our Core Values
            </h2>
            <p className="text-slate-500 text-xs md:text-sm mt-3 leading-relaxed">
              These shared principles define our operations, direct our field teams, and guide our relationships with beneficiaries.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
            {[
              { title: 'Equality', text: 'Non-discriminatory support for all.', icon: <Users size={20} /> },
              { title: 'Unity', text: 'Collective action drives change.', icon: <Award size={20} /> },
              { title: 'Empowerment', text: 'Focus on vocational self-reliance.', icon: <ShieldAlert size={20} /> },
              { title: 'Inclusivity', text: 'Special care for widows and orphans.', icon: <Heart size={20} /> },
              { title: 'Compassion', text: 'Service delivered with love and care.', icon: <Compass size={20} /> }
            ].map((val, idx) => (
              <div key={idx} className="glass-card p-6 flex flex-col items-center">
                <div className="bg-brand-green/10 text-brand-green p-3 rounded-full mb-3 inline-flex items-center justify-center">
                  {val.icon}
                </div>
                <h3 className="font-bold text-slate-800 text-xs uppercase mb-1">{val.title}</h3>
                <p className="text-slate-500 text-[10px] leading-tight">{val.text}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Leadership Board — Photo cards with hover bio overlay */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight uppercase">
              Our Executives
            </h2>
            <p className="text-slate-500 text-xs md:text-sm mt-3 leading-relaxed">
              Hover over or tap a photo to read each leader's personal message and vision for PWO.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5">
            {executives.map((member, idx) => (
              <TeamCard key={idx} member={member} />
            ))}
          </div>

          {/* Founder card — full width below */}
          <div className="mt-6 max-w-xs mx-auto">
            <div className="glass-card p-6 text-center border-t-2 border-brand-orange">
              <div className="w-20 h-20 rounded-full bg-brand-orange/10 text-brand-orange flex items-center justify-center mx-auto mb-4 font-bold text-lg border-2 border-brand-orange/30 overflow-hidden">
                {chairman.photo ? (
                  <img src={chairman.photo} alt={chairman.name} className="w-full h-full object-cover" />
                ) : (
                  initialsFR
                )}
              </div>
              <h3 className="font-extrabold text-slate-800 text-xs">{chairman.name}</h3>
              <span className="text-brand-orange text-[10px] font-bold uppercase tracking-wider block mt-1">
                {chairman.title}
              </span>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
