import React, { useState } from 'react';
import { ShieldCheck, Eye, Download } from 'lucide-react';
import Modal from '../components/Modal';

// Helper image imports
import certSecp from '../assets/images/cert_secp.jpg';
import certFbr from '../assets/images/cert_fbr.png';
import certCharity from '../assets/images/cert_charity.jpg';

// Import certificate PNG images
import fbrCertImg from '../assets/images/FBR.PNG';
import secpCertImg from '../assets/images/SECP.PNG';
import pccCertImg from '../assets/images/punjab-charity-commission.PNG';
import certPcp from '../assets/images/pcb-logo.jpeg';
import pcbCertImg from '../assets/images/pcb-certificate.jpeg';
import certShariah from '../assets/images/shariah-seal.png';
import shariahCertImg from '../assets/images/shariah-certificate.jpeg';

const credentials = [
  {
    id: 'license',
    title: 'SECP License',
    regNo: 'LSECP:3211',
    status: 'Active / Registered',
    description: "People Welfare Organization (PWO) is Licensed U/S 42 of Companies Act 2017 of the Securities and Exchange Commission of Pakistan (SECP) with the Reference of Licence Number 3211",
    image: certSecp,
    date: 'March 13, 2025',
    certImage: secpCertImg
  },

  {
    id: 'fbr',
    title: 'NTN Certificate (FBR)',
    regNo: 'NTN: G356708-2',
    status: 'Tax Exempted Status',
    description: 'People Welfare Organization (PWO) is Registered with the Federal Board of Revenue of Pakistan (FBR) under Principle Line of Activity of 890111, 873000 & 889000 with the Reference of National Tax Number G356708-2',
    image: certFbr,
    date: 'March 18, 2025',
    certImage: fbrCertImg
  },
  {
    id: 'charity',
    title: 'Punjab Charity Commission Certificate',
    regNo: 'PB-1070830569434526',
    status: 'Active Commission Holder',
    description: 'People Welfare Organization (PWO) is Registered with the Punjab Charity Commission of Pakistan (PCC) under Section 6(b) of the Punjab Charities act 2018 with the Reference of Registration Number PB-1070830569434526',
    image: certCharity,
    date: 'September 24, 2025',
    certImage: pccCertImg
  },
  {
    id: 'pcp',
    title: 'Pakistan Centre for Philanthropy (PCP)',
    regNo: 'PCP/2026/1884',
    status: 'NPO Good Practice',
    description: 'People Welfare Organization (PWO) demonstrates excellence and leadership as per NPO evaluation standards notified by FBR and certified by Pakistan Centre for Philanthropy.',
    image: certPcp,
    date: '2026',
    certImage: pcbCertImg
  },
  {
    id: 'shariah',
    title: 'Shariah Compliance Certificate',
    regNo: 'AKSA/ZC-0035/27',
    status: 'Shariah Compliant',
    description: 'People Welfare Organization (PWO) Zakat Management System is reviewed and certified for Shariah Compliance in Zakat collection and distribution by Al-Kitab Shariah Advisory (SECP Reg: SECP/IFD/SA/165/2026).',
    image: certShariah,
    date: 'September 28, 2026',
    certImage: shariahCertImg
  }
];

export default function Credential() {
  const [activeCert, setActiveCert] = useState(null);

  return (
    <div className="flex flex-col">
      {/* Banner */}
      <section className="bg-gradient-to-r from-brand-green-dark to-brand-green text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase">Official Credentials</h1>
          <p className="text-slate-200 text-xs md:text-sm mt-3 max-w-xl mx-auto leading-relaxed">
            Our Registration certificates Charters.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {credentials.map((cert) => (
              <div key={cert.id} className="glass-card bg-white p-6 flex flex-col justify-between group">
                <div>

                  {/* Direct Logo Display */}
                  <div
                    className="relative w-full h-36 mb-6 bg-white border border-slate-150 rounded-xl p-4 cursor-pointer flex items-center justify-center group/thumb overflow-hidden shadow-sm"
                    onClick={() => setActiveCert(cert)}
                    title={`Preview Certificate: ${cert.title}`}
                  >
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover/thumb:scale-105"
                    />
                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-center justify-center text-white gap-1.5 text-xs font-bold">
                      <Eye size={16} />
                      <span>Preview Certification</span>
                    </div>
                  </div>

                  <h3 className="font-bold text-slate-800 text-sm leading-snug mb-2 group-hover:text-brand-green transition-colors min-h-[40px] text-center">
                    {cert.title}
                  </h3>

                  <div className="flex flex-col gap-1 text-center text-[10px] mb-4">
                    <span className="font-bold text-brand-green font-mono uppercase tracking-wide">
                      {cert.regNo}
                    </span>
                    <span className="font-semibold text-slate-400">Issued: {cert.date}</span>
                    <span className="bg-emerald-100 text-emerald-800 font-bold self-center px-2.5 py-0.5 rounded-full uppercase tracking-wider text-[9px] mt-1.5">
                      {cert.status}
                    </span>
                  </div>

                  <p className="text-slate-500 text-[11px] leading-relaxed mb-6 text-center">
                    {cert.description}
                  </p>
                </div>

                <div className="border-t border-slate-150 pt-4 flex items-center gap-3">
                  <button
                    onClick={() => setActiveCert(cert)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 bg-slate-100 hover:bg-brand-green hover:text-white text-slate-700 text-xs font-bold py-2 rounded-xl transition-all border border-slate-200 hover:border-brand-green cursor-pointer"
                  >
                    <Eye size={14} />
                    <span>View Certification</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-white rounded-2xl p-6 border border-slate-150 text-center max-w-2xl mx-auto shadow-md">
            <h3 className="font-extrabold text-slate-855 text-sm mb-1 uppercase tracking-tight">Need verification confirmation?</h3>
            <p className="text-slate-500 text-xs mb-4 leading-relaxed">
              If you require physical duplicates or stamp-certified copies of PWO registrations for institutional donations, please send a direct request.
            </p>
            <a
              href="/contact-us"
              className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-green-light text-white font-bold text-xs px-6 py-2.5 rounded-xl transition-all shadow-md shadow-brand-green/20"
            >
              Contact Admin Desk
            </a>
          </div>

        </div>
      </section>

      {/* Lightbox Modal */}
      {activeCert && (
        <Modal
          isOpen={!!activeCert}
          onClose={() => setActiveCert(null)}
          title={activeCert.title}
        >
          <div className="flex flex-col gap-4">
            <div className="w-full bg-slate-50 p-2 border border-slate-200 rounded-xl overflow-hidden flex items-center justify-center">
              <img
                src={activeCert.certImage}
                alt={activeCert.title}
                className="max-h-[70vh] w-auto object-contain rounded-lg shadow-sm mx-auto"
              />
            </div>
            <p className="text-slate-500 text-xs leading-relaxed text-center font-medium font-sans">
              {activeCert.description}
            </p>
            {/* <div className="flex justify-center pt-2">
              <a
                href={activeCert.certImage}
                download={`${activeCert.title}.PNG`}
                className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-green-light text-white font-bold text-xs py-2.5 px-6 rounded-xl transition-all shadow-md shadow-brand-green/20"
              >
                <Download size={14} />
                <span>Download Certificate Image</span>
              </a>
            </div> */}
          </div>
        </Modal>
      )}

    </div>
  );
}
