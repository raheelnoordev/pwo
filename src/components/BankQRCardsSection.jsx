import React from 'react';
import { QrCode, Scan, Smartphone } from 'lucide-react';
import alHabibQR from '../assets/images/banks_combined/AL_HabeebQR.PNG';
import faysalQR from '../assets/images/banks_combined/FaysalQR.PNG';
import meezanQR from '../assets/images/banks_combined/MeezanQR.PNG';
import meezanQR1 from '../assets/images/banks_combined/MeezanQR1.PNG';

const qrBanks = [
  {
    id: 1,
    name: 'Bank Al Habib Limited',
    //accountTitle: 'Scan to Donate via AL Habib',
    image: alHabibQR,
    color: 'from-[#005a9c] to-[#0085ca]',
    accent: 'border-[#005a9c]',
  },
  {
    id: 2,
    name: 'Meezan Bank Limited',
    //accountTitle: 'Scan to Donate via Meezan',
    image: meezanQR,
    color: 'from-[#652d87] to-[#8d47bc]',
    accent: 'border-[#652d87]',
  },
  {
    id: 3,
    name: 'Faysal Bank Limited',
    //accountTitle: 'Scan to Donate via Faysal',
    image: faysalQR,
    color: 'from-[#002f6c] to-[#005a9c]',
    accent: 'border-[#002f6c]',
  },

  {
    id: 4,
    name: 'Meezan Bank Limited',
    //accountTitle: 'Scan to Donate via Meezan',
    image: meezanQR1,
    color: 'from-[#652d87] to-[#8d47bc]',
    accent: 'border-[#652d87]',
  }
];

export default function BankQRCardsSection() {
  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-32 -right-32 w-96 h-96 bg-brand-green/10 rounded-full blur-3xl opacity-60"></div>
        <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-brand-green/5 rounded-full blur-3xl opacity-60"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold text-brand-green uppercase tracking-wider bg-brand-green/10 px-4 py-1.5 rounded-full mb-4 inline-block">
            Digital Payments
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-slate-800 tracking-tight mt-4 mb-5 flex items-center justify-center gap-3">
            <QrCode className="text-brand-green" size={42} />
            SCAN TO DONATE
          </h2>
          <p className="text-slate-500 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Support our causes instantly by scanning the QR codes below with your mobile banking or payment app. Your generous contributions make a real difference in the lives of many.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {qrBanks.map((bank) => (
            <div
              key={bank.id}
              className={`bg-white rounded-[2rem] p-6 sm:p-8 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-[6px] ${bank.accent} flex flex-col items-center group relative`}
            >
              <div className={`w-full bg-gradient-to-br ${bank.color} rounded-2xl p-5 text-center mb-8 shadow-lg relative overflow-hidden`}>
                <div className="absolute -right-4 -top-4 opacity-10 transform rotate-12">
                  <Scan size={120} />
                </div>
                <h3 className="text-white font-extrabold text-xl mb-1 relative z-10 tracking-wide">{bank.name}</h3>
                <p className="text-white/90 text-xs font-medium relative z-10 uppercase tracking-wider">{bank.accountTitle}</p>
              </div>

              <div className="relative w-full aspect-square max-w-[280px] mx-auto p-2 bg-white rounded-3xl shadow-inner border-2 border-slate-100 group-hover:border-brand-green/50 transition-colors duration-300 flex items-center justify-center">
                <img
                  src={bank.image}
                  alt={`${bank.name} QR Code`}
                  className="w-full h-full object-contain rounded-2xl group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
