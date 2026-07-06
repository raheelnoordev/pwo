import React from 'react';
import { Link } from 'react-router-dom';
import { ContactForm } from '../components/Forms';
import { contactInfo } from '../data/contactInfo';
import { Phone, Mail, MapPin, Clock, ShieldCheck } from 'lucide-react';
import ovSystemImg from '../assets/images/OV_System.jpeg';

export default function ContactUs() {
  return (
    <div className="flex flex-col">
      {/* Banner */}
      <section className="bg-gradient-to-r from-brand-green-dark to-brand-green text-white py-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight uppercase">Contact Us</h1>
          <p className="text-slate-200 text-xs md:text-sm mt-3 max-w-xl mx-auto leading-relaxed">
            Get in touch with PWO. Our team is here to answer your queries, coordinate donations, or discuss partnership opportunities.
          </p>
        </div>
      </section>

      {/* Main Row */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Info Card Column */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-xl flex flex-col gap-6">
              <h3 className="font-extrabold text-slate-800 text-lg uppercase tracking-tight pb-3 border-b border-slate-100">
                PWO Contact Desk
              </h3>

              <ul className="flex flex-col gap-5 text-slate-650 text-xs">
                <li className="flex gap-3">
                  <MapPin size={18} className="text-brand-green shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <strong className="text-slate-800 font-bold uppercase text-[10px]">Head Office</strong>
                    <span className="leading-relaxed">{contactInfo.address}</span>
                  </div>
                </li>

                <li className="flex gap-3">
                  <Phone size={18} className="text-brand-green shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <strong className="text-slate-800 font-bold uppercase text-[10px]">Phone Lines</strong>
                    <a href={`tel:${contactInfo.phone}`} className="hover:text-brand-green">
                      {contactInfo.phoneFormatted} (Landline)
                    </a>
                    <a href={contactInfo.whatsappPrimaryLink} target="_blank" rel="noopener noreferrer" className="hover:text-brand-green text-emerald-600 font-bold">
                      {contactInfo.whatsappPrimary} (Primary WhatsApp)
                    </a>
                  </div>
                </li>

                <li className="flex gap-3">
                  <Mail size={18} className="text-brand-green shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <strong className="text-slate-800 font-bold uppercase text-[10px]">Email Address</strong>
                    <a href={`mailto:${contactInfo.email}`} className="hover:text-brand-green">
                      {contactInfo.email}
                    </a>
                  </div>
                </li>

                <li className="flex gap-3">
                  <Clock size={18} className="text-brand-green shrink-0 mt-0.5" />
                  <div className="flex flex-col gap-1">
                    <strong className="text-slate-800 font-bold uppercase text-[10px]">Office Hours</strong>
                    <span>Monday - Saturday: 09:00 AM - 06:00 PM</span>
                  </div>
                </li>
              </ul>

              {/* Online Verification Banner Link */}
              <div className="border-t border-slate-100 pt-5 mt-2 flex justify-center">
                <Link
                  to="/employee-verification"
                  className="block group overflow-hidden rounded-xl border border-slate-200 hover:border-brand-green transition-all shadow-sm hover:shadow-md cursor-pointer w-[100px] h-[100px]"
                  title="Go to Online Verification Portal"
                >
                  <img
                    src={ovSystemImg}
                    alt="Online Verification System"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </Link>
              </div>
            </div>

            {/* Google Map Embed */}
            <div className="rounded-3xl overflow-hidden border border-slate-100 shadow-xl h-64 relative bg-slate-100 group">
              <a 
                href="https://www.google.com/maps/place/People+Welfare+Organization/@31.5656479,74.3947676,750m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3919050027c9f18b:0x5016d7deaec6ca48!8m2!3d31.5656479!4d74.3947676!16s%2Fg%2F11yxzkj4v6?entry=ttu&g_ep=EgoyMDI2MDYyOS4wIKXMDSoASAFQAw%3D%3D" 
                target="_blank" 
                rel="noopener noreferrer"
                className="absolute inset-0 z-10 block cursor-pointer"
                title="Open in Google Maps"
              >
                <div className="absolute inset-0 bg-brand-green/0 group-hover:bg-brand-green/20 transition-colors duration-300 flex items-center justify-center">
                  <div className="bg-white/95 text-brand-green font-bold text-sm px-5 py-2.5 rounded-full opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0 duration-300 shadow-xl">
                    View on Google Maps
                  </div>
                </div>
              </a>
              <iframe
                title="PWO Office Location"
                src={contactInfo.mapEmbedUrl}
                className="absolute inset-0 w-full h-full border-0 pointer-events-none"
                allowFullScreen=""
                loading="lazy"
              />
            </div>
          </div>

          {/* Form Card Column */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 border border-slate-100 shadow-xl">
            <h3 className="font-extrabold text-slate-800 text-lg uppercase tracking-tight mb-2">
              Send an Online Inquiry
            </h3>
            <p className="text-slate-500 text-xs mb-6">
              Complete the quick contact form below and our staff will respond within 24 working hours.
            </p>

            <ContactForm />
          </div>

        </div>
      </section>

    </div>
  );
}
