import React, { useState } from 'react';
import { Landmark, Copy, CheckCircle } from 'lucide-react';
import { donationBanks } from '../data/donationBanks';
import { contactInfo } from '../data/contactInfo';
import { WhatsappIcon } from './SocialIcons';

// Import downloaded bank logo assets
import habibLogo from '../assets/images/banks_combined/al-habeeb-logo.jpeg';
import faysalLogo from '../assets/images/banks_combined/faysal-bank-logo.jpeg';
import easypaisaLogo from '../assets/images/banks_combined/easypisa-logo.jpeg';
import askariLogo from '../assets/images/banks_combined/askari-bank-logo.jpeg';
import makramahLogo from '../assets/images/banks_combined/makarma-logo.jpeg';
import ublLogo from '../assets/images/banks_combined/ubl-bank-logo.jpeg';
import meezanLogo from '../assets/images/banks_combined/Meezan-bank-logo.jpeg';
import alliedLogo from '../assets/images/banks_combined/allied-bank-logo.jpeg';
import defaultBankLogo from '../assets/images/pwo_logo.png';

const bankLogoMap = {
  'bank-al-habib': habibLogo,
  'faysal-bank': faysalLogo,
  'easypaisa': easypaisaLogo,
  'bank-makramah': makramahLogo,
  'askari-bank': askariLogo,
  'ubl': ublLogo,
  'meezan-bank': meezanLogo,
  'allied-bank': alliedLogo
};

export default function BankCardsSection() {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopyText = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section className="py-16 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-bold text-brand-green uppercase tracking-wider bg-brand-green/10 px-3 py-1 rounded-full">
            Direct Bank Support
          </span>
          <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight mt-4 uppercase">
            Official Bank Accounts
          </h2>
          <p className="text-slate-500 text-xs md:text-sm leading-relaxed mt-2">
            Transfer funds directly to PWO's audited accounts. Click copy to copy numbers/IBAN and share the receipt with us.
          </p>
        </div>

        {/* Bank Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {donationBanks.map((bank) => {
            const logo = bankLogoMap[bank.id] || defaultBankLogo;
            return (
              <div key={bank.id} className="glass-card bg-white p-6 flex flex-col justify-between group">
                <div>
                  {/* Logo header */}
                  <div className="flex justify-between items-center mb-6">
                    <img
                      src={logo}
                      alt={bank.bankName}
                      className="h-20 sm:h-24 w-auto object-contain max-w-[85%]"
                    />
                    <Landmark size={20} className="text-slate-300 group-hover:text-brand-green transition-colors" />
                  </div>

                  {/* Account Title */}
                  <div className="mb-4">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                      Account Title
                    </span>
                    <strong className="text-slate-800 text-xs sm:text-sm">
                      {bank.accountTitle}
                    </strong>
                  </div>

                  {/* Account Number */}
                  <div className="mb-4">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                      Account Number
                    </span>
                    <div className="flex items-center justify-between gap-2 mt-0.5">
                      <strong className="text-brand-green font-mono text-xs sm:text-sm">
                        {bank.accountNumber}
                      </strong>
                      <button
                        onClick={() => handleCopyText(bank.accountNumber, `${bank.id}-num`)}
                        className="text-slate-400 hover:text-brand-green p-1 hover:bg-slate-100 rounded-lg transition-all cursor-pointer"
                        title="Copy Account Number"
                        type="button"
                      >
                        {copiedId === `${bank.id}-num` ? <CheckCircle size={14} className="text-emerald-500" /> : <Copy size={14} />}
                      </button>
                    </div>
                  </div>

                  {/* IBAN */}
                  <div className="mb-6">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
                      IBAN Number
                    </span>
                    <div className="flex items-center justify-between gap-2 mt-0.5">
                      <strong className="text-slate-800 font-mono text-[11px] sm:text-xs">
                        {bank.iban}
                      </strong>
                      <button
                        onClick={() => handleCopyText(bank.iban, `${bank.id}-iban`)}
                        className="text-slate-400 hover:text-brand-green p-1 hover:bg-slate-100 rounded-lg transition-all cursor-pointer"
                        title="Copy IBAN"
                        type="button"
                      >
                        {copiedId === `${bank.id}-iban` ? <CheckCircle size={14} className="text-emerald-500" /> : <Copy size={14} />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
