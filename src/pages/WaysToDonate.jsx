import React, { useState } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { donationBanks } from '../data/donationBanks';
import { DonationPickupForm } from '../components/Forms';
import Modal from '../components/Modal';
import BankQRCardsSection from '../components/BankQRCardsSection';
import { contactInfo } from '../data/contactInfo';
import { Landmark, Copy, CheckCircle, Truck, Heart, CreditCard } from 'lucide-react';
import { WhatsappIcon } from '../components/SocialIcons';

// Helper image mapping for banks logos (using downloaded bank logo assets!)
import habibLogo from '../assets/images/banks_combined/al-habeeb-logo.jpeg';
import faysalLogo from '../assets/images/banks_combined/faysal-bank-logo.jpeg';
import easypaisaLogo from '../assets/images/banks_combined/easypisa-logo.jpeg';
import askariLogo from '../assets/images/banks_combined/askari-bank-logo.jpeg';
import makramahLogo from '../assets/images/banks_combined/makarma-logo.jpeg';
import ublLogo from '../assets/images/banks_combined/ubl-bank-logo.jpeg';
import meezanLogo from '../assets/images/banks_combined/Meezan-bank-logo.jpeg';
import alliedLogo from '../assets/images/banks_combined/allied-bank-logo.jpeg';
// Fallback logo if missing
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

export default function WaysToDonate() {
  const location = useLocation();
  const preSelectedAmount = location.state?.amount;
  const [copiedId, setCopiedId] = useState(null);
  const [isPickupOpen, setIsPickupOpen] = useState(false);

  const handleCopyText = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    console.log('Copied to clipboard:', text);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex flex-col">

      {/* Banner */}
      <section className="bg-gradient-to-r from-brand-green-dark to-brand-green text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase">Ways to Donate</h1>
          <p className="text-slate-200 text-xs md:text-sm mt-3 max-w-xl mx-auto leading-relaxed">
            Support PWO through direct bank deposit, mobile account transfers, or doorstep donation pickups.
          </p>
        </div>
      </section>

      {/* Main Container */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-10">

          {/* Online Donation CTA */}
          <div className="bg-gradient-to-r from-brand-green to-brand-green-dark rounded-2xl p-6 md:p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-lg">
            <div className="flex items-start gap-4">
              <div className="bg-white/15 p-3 rounded-xl shrink-0">
                <CreditCard size={28} />
              </div>
              <div>
                <h3 className="font-extrabold text-lg uppercase tracking-tight">Donate Online</h3>
                <p className="text-emerald-100 text-xs mt-1 leading-relaxed max-w-lg">
                  Use Test Payment to walk through checkout, or PayFast once merchant keys are connected. You can also transfer to any bank or EasyPaisa account below.
                </p>
              </div>
            </div>
            <Link
              to="/donate"
              state={{ amount: preSelectedAmount }}
              className="bg-white text-brand-green hover:bg-emerald-50 font-extrabold text-xs uppercase px-6 py-3.5 rounded-xl transition-all shadow-md whitespace-nowrap shrink-0"
            >
              Pay Online Now
            </Link>
          </div>

          {/* Passed amount notification */}
          {preSelectedAmount && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl p-5 flex items-center justify-between gap-4 animate-pulse">
              <div className="flex items-center gap-3">
                <Heart size={24} className="text-brand-green shrink-0 fill-brand-green animate-bounce" />
                <div>
                  <h4 className="font-extrabold text-xs uppercase">Selected Contribution Amount</h4>
                  <p className="text-slate-600 text-xs mt-0.5">
                    You have chosen to sponsor with <strong className="text-slate-850">PKR {parseInt(preSelectedAmount).toLocaleString()}</strong>. Please deposit this sum into any of our bank accounts below.
                  </p>
                </div>
              </div>
              <span className="text-brand-green font-extrabold text-sm md:text-base whitespace-nowrap bg-emerald-100 px-3.5 py-1.5 rounded-xl border border-brand-green/20">
                PKR {parseInt(preSelectedAmount).toLocaleString()}
              </span>
            </div>
          )}

          {/* Section 1: Banking Grid */}
          <div>
            <div className="text-center max-w-xl mx-auto mb-10">
              <h2 className="text-xl md:text-2xl font-extrabold text-slate-800 uppercase tracking-tight">
                Bilateral Banking Partners
              </h2>
              <p className="text-slate-500 text-xs mt-1.5 leading-relaxed">
                Deposit cash or perform mobile fund transfer. Click copy to copy numbers/IBAN.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                            className="text-slate-400 hover:text-brand-green p-1 hover:bg-slate-100 rounded-lg transition-all"
                            title="Copy Account Number"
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
                            className="text-slate-400 hover:text-brand-green p-1 hover:bg-slate-100 rounded-lg transition-all"
                            title="Copy IBAN"
                          >
                            {copiedId === `${bank.id}-iban` ? <CheckCircle size={14} className="text-emerald-500" /> : <Copy size={14} />}
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-slate-100 pt-4 flex gap-2">
                      <a
                        href={contactInfo.whatsappPrimaryLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-1.5 bg-slate-100 hover:bg-brand-green hover:text-white text-slate-700 text-xs font-bold py-2 rounded-xl transition-all border border-slate-200 hover:border-brand-green"
                      >
                        <WhatsappIcon size={14} />
                        <span>Share Receipt</span>
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Section 2: In-Kind and Doorstep Pickup Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch mt-6">

            {/* In-Kind Card */}
            <div className="bg-white rounded-3xl p-8 border border-slate-150 shadow-md flex flex-col justify-between">
              <div>
                <span className="bg-brand-green/10 text-brand-green font-bold text-[9px] px-2.5 py-1 rounded-full uppercase tracking-wider self-start inline-block mb-4">
                  In-Kind Donations
                </span>
                <h3 className="font-extrabold text-slate-800 text-lg uppercase mb-3 tracking-tight">
                  Donate Food, Clothes & Medicines
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed mb-6">
                  PWO accepts dry food grains, medical equipment, blankets, and school kits for distribution in slums and relief camps. You can drop off material donations directly at our head office or coordinate transit details.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 border-t border-slate-100 pt-5 mt-auto">
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs py-2.5 px-5 rounded-xl transition-all"
                >
                  Email Drop-off Query
                </a>
              </div>
            </div>

            {/* Doorstep Card */}
            <div className="bg-white rounded-3xl p-8 border border-slate-150 shadow-md flex flex-col justify-between">
              <div>
                <span className="bg-brand-green/10 text-brand-green font-bold text-[9px] px-2.5 py-1 rounded-full uppercase tracking-wider self-start inline-block mb-4">
                  Doorstep Donation Collection
                </span>
                <h3 className="font-extrabold text-slate-800 text-lg uppercase mb-3 tracking-tight">
                  Request Doorstep Collection
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed mb-6">
                  We run a local collection service in Lahore and major cities of Punjab. Submit a pickup request and our collection officers will visit your home/office on the preferred date to collect the material donations.
                </p>
              </div>

              <div className="flex flex-wrap gap-4 border-t border-slate-100 pt-5 mt-auto">
                <button
                  onClick={() => setIsPickupOpen(true)}
                  className="bg-brand-green hover:bg-brand-green-light text-white font-bold text-xs py-2.5 px-5 rounded-xl inline-flex items-center gap-2 shadow-md transition-all"
                >
                  <Truck size={16} />
                  <span>Request Pickup Form</span>
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Bank QR Codes Section */}
      <BankQRCardsSection />

      {/* Doorstep Collection Modal */}
      {isPickupOpen && (
        <Modal
          isOpen={isPickupOpen}
          onClose={() => setIsPickupOpen(false)}
          title="Doorstep Pickup Request"
        >
          <p className="text-slate-500 text-[11px] leading-relaxed mb-4">
            Verify address details. Our coordination team will phone you before dispatching the van.
          </p>
          <DonationPickupForm />
        </Modal>
      )}

    </div>
  );
}
