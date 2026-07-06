import React from 'react';
import { ShieldCheck, Award } from 'lucide-react';

// PWO Brand Logo
import pwoLogo from '../assets/images/pwo_logo.png';
import CredentialsSection from '../components/CredentialsSection';

// Actual certificate/registration images downloaded from pwopak.org
import certSecp from '../assets/images/imageye___-_imgi_40_secp-logo-150x150-1.jpg';
import certFbr from '../assets/images/imageye___-_imgi_36_fbr-150x150-1.png';
import certCharity from '../assets/images/society-renewal-with-punjab-charity-commission-150x150.jpg';

const registrations = [
  {
    id: 'secp',
    title: 'Securities & Exchange Commission of Pakistan (SECP)',
    regNo: 'UIN: 0239401 / PWO-2024',
    status: 'Registered Non-Profit',
    description: 'Incorporated under the Companies Act 2017 as a non-profit association, ensuring full legal compliance with corporate governance guidelines.',
    logo: certSecp
  },
  {
    id: 'fbr',
    title: 'Federal Board of Revenue (FBR)',
    regNo: 'NTN: 8940283-4',
    status: 'Tax Exempted Philanthropic Org',
    description: 'Registered under Section 2(36) of the Income Tax Ordinance 2001, providing tax credit benefits for local and corporate donations.',
    logo: certFbr
  },
  {
    id: 'charity',
    title: 'Punjab Charity Commission Registration',
    regNo: 'Reg No: PB-LHR-2024-9028',
    status: 'Active Charter Holder',
    description: 'Registered and authorized by the Punjab Charity Commission to collect charity, perform donations drives, and deploy social welfare programs.',
    logo: certCharity
  }
];

export default function Registration() {
  return (
    <div className="flex flex-col">
      
      {/* Banner */}
      <section className="bg-gradient-to-r from-brand-green-dark to-brand-green text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10 flex flex-col items-center gap-5">
          {/* PWO Logo */}
          <div className="bg-white/15 backdrop-blur-sm p-3 rounded-2xl border border-white/20 shadow-lg">
            <img
              src={pwoLogo}
              alt="People Welfare Organization Logo"
              className="h-16 w-auto object-contain"
            />
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase">NGO Registration</h1>
          <p className="text-slate-200 text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
            Legal registrations under Government of Pakistan charters and provincial authorities.
          </p>
        </div>
      </section>

      {/* Credentials Section rendering from components */}
      <CredentialsSection />

      {/* Verification instructions */}
      <section className="py-16 bg-white border-t border-slate-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-xl font-extrabold text-slate-800 uppercase tracking-tight mb-4">
            How to Verify Our Registrations
          </h2>
          <p className="text-slate-500 text-xs leading-relaxed max-w-2xl mx-auto mb-8">
            PWO supports public check-ups. You can verify our active status by entering our registration numbers on the official government portals below.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-slate-700 font-medium">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <strong className="text-slate-850 block mb-1 font-bold">SECP Portal</strong>
              <span className="text-[10px] text-slate-500 leading-normal block">
                Search "People Welfare Organization" under company registry at <a href="https://www.secp.gov.pk" target="_blank" rel="noreferrer" className="text-brand-green hover:underline">secp.gov.pk</a>
              </span>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <strong className="text-slate-850 block mb-1 font-bold">FBR Taxpayer List</strong>
              <span className="text-[10px] text-slate-500 leading-normal block">
                Check our NTN <strong className="font-mono text-brand-green">8940283-4</strong> on FBR's Active Taxpayer List (ATL) portal.
              </span>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <strong className="text-slate-850 block mb-1 font-bold">PCC Register</strong>
              <span className="text-[10px] text-slate-500 leading-normal block">
                Verify our status on the Punjab Charity Commission list using our Reg No PB-LHR-2024-9028.
              </span>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
