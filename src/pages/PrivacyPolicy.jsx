import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div className="flex flex-col">
      {/* Banner */}
      <section className="bg-gradient-to-r from-brand-green-dark to-brand-green text-white py-16 text-center relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase">Privacy Policy</h1>
          <p className="text-slate-200 text-xs md:text-sm mt-3 max-w-xl mx-auto leading-relaxed">
            Learn how the People Welfare Organization protects donor records and visitor data.
          </p>
        </div>
      </section>

      {/* Details */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-xs sm:text-sm text-slate-650 leading-relaxed flex flex-col gap-6">
          <h2 className="text-lg font-bold text-slate-800 uppercase tracking-tight">1. Information Collection</h2>
          <p>
            We collect personal records when you donate, sign up to volunteer, submit job applications under careers, or request doorstep collections. This information includes your Full Name, email address, WhatsApp numbers, residential location, and transaction details.
          </p>

          <h2 className="text-lg font-bold text-slate-800 uppercase tracking-tight">2. Use of Information</h2>
          <p>
            Collected details are utilized to process donations, send transaction confirmations, coordinate volunteer field operations, review HR applications, and email annual audit impact statements. We never lease, trade, or distribute your credentials to third-party marketing companies.
          </p>

          <h2 className="text-lg font-bold text-slate-800 uppercase tracking-tight">3. Data Security & Storage</h2>
          <p>
            PWO enforces robust cybersecurity measures to lock and protect stored database records. Hardcopy registers are filed inside restricted head offices, and digital backups are encrypted. All bank transactions are handled by partner banking portals directly.
          </p>

          <h2 className="text-lg font-bold text-slate-800 uppercase tracking-tight">4. Cookies & Web Monitoring</h2>
          <p>
            Our web application uses basic cookies to record session dismissals (like our Development Modal) and track generic analytics coordinates, helping us improve browsing responsiveness.
          </p>

          <div className="border-t border-slate-200 pt-6 mt-4 text-[10px] text-slate-400 font-bold">
            Last Updated: January 01, 2025
          </div>
        </div>
      </section>
    </div>
  );
}
