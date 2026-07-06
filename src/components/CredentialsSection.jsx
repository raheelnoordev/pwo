import React, { useState } from 'react';
import { Download, ShieldCheck, Eye } from 'lucide-react';
import Modal from './Modal';

// Import certificate logos
import certSecp from '../assets/images/cert_secp.jpg';
import certFbr from '../assets/images/cert_fbr.png';
import certCharity from '../assets/images/cert_charity.jpg';

// Import certificate PNG images
import fbrCertImg from '../assets/images/FBR.PNG';
import secpCertImg from '../assets/images/SECP.PNG';
import secp2CertImg from '../assets/images/SECP2.PNG';
import pccCertImg from '../assets/images/punjab-charity-commission.PNG';

const certificates = [
  {
    title: 'SECP License',
    regNo: 'License under section 42 of Companies Act 2017',
    authority: 'Government of Pakistan',
    desc: 'Official registration charter issued under the Societies Registration Act, authorizing PWO to operate as a charitable non-profit organization.',
    image: certSecp,
    certImage: secpCertImg
  },
  {
    title: 'Certificate of Incorporation',
    regNo: 'Under copprate',
    authority: 'SECP Pakistan',
    desc: 'Statutory registration certificate from the Securities & Exchange Commission of Pakistan, confirming legal corporate association.',
    image: certSecp,
    certImage: secp2CertImg
  },
  {
    title: 'NTN & Tax Status Cert',
    regNo: 'NTN: 8940283-4',
    authority: 'Federal Board of Revenue (FBR)',
    desc: 'FBR registration verifying active tax status and tax-exemption eligibility under Section 2(36) of the Income Tax Ordinance.',
    image: certFbr,
    certImage: fbrCertImg
  },
  {
    title: 'Punjab Charity Commission Cert',
    regNo: 'Reg No: PB-LHR-2024-9028',
    authority: 'Punjab Charity Commission (PCC)',
    desc: 'Charter allowing public fundraising, charity collection, and regional welfare program deployments across Punjab province.',
    image: certCharity,
    certImage: pccCertImg
  }
];

export default function CredentialsSection() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section className="py-16 bg-slate-50 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-brand-green uppercase tracking-wider bg-brand-green/10 px-3 py-1 rounded-full">
            NGO Credentials
          </span>
          <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight mt-4 uppercase">
            Official Registrations & Charters
          </h2>
          <p className="text-slate-500 text-xs md:text-sm leading-relaxed mt-2">
            Verify our active compliance documents. Click on any certificate image to preview or download.
          </p>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certificates.map((cert, idx) => (
            <div key={idx} className="bg-white border border-slate-150 rounded-2xl p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition-all group">
              <div>
                {/* Certificate image thumbnail */}
                <div
                  className="relative w-full h-36 mb-5 bg-white rounded-xl overflow-hidden group/thumb cursor-pointer border border-slate-150 flex items-center justify-center p-4"
                  onClick={() => setSelectedCert(cert)}
                  title={`Preview Certificate: ${cert.title}`}
                >
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover/thumb:scale-105"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/thumb:opacity-100 transition-opacity flex items-center justify-center text-white gap-1.5 text-xs font-bold">
                    <Eye size={16} />
                    <span>Preview Certification</span>
                  </div>
                </div>

                <h3 className="font-extrabold text-slate-800 text-sm leading-tight mb-1">
                  {cert.title}
                </h3>
                <span className="text-[10px] bg-brand-green/10 text-brand-green font-bold px-2 py-0.5 rounded-md uppercase inline-block mb-3">
                  {cert.authority}
                </span>

                <div className="text-[10.5px] font-bold text-slate-700 font-mono mb-3 bg-slate-50 p-2 rounded-lg border border-slate-100">
                  {cert.regNo}
                </div>

                <p className="text-slate-500 text-[11px] leading-relaxed mb-6">
                  {cert.desc}
                </p>
              </div>

              <div className="border-t border-slate-100 pt-4 flex items-center justify-between gap-2 mt-auto">
                <button
                  onClick={() => setSelectedCert(cert)}
                  className="inline-flex items-center gap-1 text-emerald-600 hover:text-emerald-700 font-bold text-[9px] uppercase cursor-pointer"
                >
                  <ShieldCheck size={14} className="text-emerald-500" />
                  <span>Verified</span>
                </button>
                <a
                  href={cert.certImage}
                  download={`${cert.title}.PNG`}
                  className="inline-flex items-center gap-1.5 bg-brand-green hover:bg-brand-green-light text-white font-bold text-[10px] py-1.5 px-3 rounded-lg transition-colors shadow-sm cursor-pointer"
                  title={`Download Image: ${cert.title}`}
                >
                  <Download size={12} />
                  <span>Download</span>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox / Modal for Certificate Image Preview */}
      {selectedCert && (
        <Modal
          isOpen={!!selectedCert}
          onClose={() => setSelectedCert(null)}
          title={selectedCert.title}
        >
          <div className="flex flex-col gap-4">
            <div className="w-full bg-slate-50 p-2 border border-slate-200 rounded-xl overflow-hidden flex items-center justify-center">
              <img
                src={selectedCert.certImage}
                alt={selectedCert.title}
                className="max-h-[70vh] w-auto object-contain rounded-lg shadow-sm mx-auto"
              />
            </div>
            <p className="text-slate-500 text-xs leading-relaxed text-center font-medium font-sans">
              {selectedCert.desc}
            </p>
            <div className="flex justify-center pt-2">
              <a
                href={selectedCert.certImage}
                download={`${selectedCert.title}.PNG`}
                className="inline-flex items-center gap-2 bg-brand-green hover:bg-brand-green-light text-white font-bold text-xs py-2.5 px-6 rounded-xl transition-all shadow-md shadow-brand-green/20"
              >
                <Download size={14} />
                <span>Download Certificate Image</span>
              </a>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}
