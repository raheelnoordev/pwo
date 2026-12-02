import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { contactInfo } from './data/contactInfo';
import { WhatsappIcon } from './components/SocialIcons';

// Layout components
import TopBar from './components/TopBar';
import Header from './components/Header';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import AboutUs from './pages/AboutUs';
import Credential from './pages/Credential';
import Registration from './pages/Registration';
import EmployeeVerification from './pages/EmployeeVerification';
import AuditReport from './pages/AuditReport';
import Programs from './pages/Programs';
import ProgramDetail from './pages/ProgramDetail';
import AquaCare from './pages/AquaCare';
import OrphanCare from './pages/OrphanCare';
import HungerCare from './pages/HungerCare';
import DisasterRelief from './pages/DisasterRelief';
import CommunityCare from './pages/CommunityCare';
import Empowerment from './pages/Empowerment';
import ContactUs from './pages/ContactUs';
import Blogs from './pages/Blogs';
import Gallery from './pages/Gallery';
import FAQs from './pages/FAQs';
import Careers from './pages/Careers';
import BecomeVolunteer from './pages/BecomeVolunteer';
import BecomeCsrPartner from './pages/BecomeCsrPartner';
import BecomeExecutiveMember from './pages/BecomeExecutiveMember';
import BecomePartner from './pages/BecomePartner';
import WaysToDonate from './pages/WaysToDonate';
import DonateOnline from './pages/DonateOnline';
import PaymentSuccess from './pages/PaymentSuccess';
import PaymentFailed from './pages/PaymentFailed';
import PaymentDemo from './pages/PaymentDemo';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsConditions from './pages/TermsConditions';
import ZakatCalculator from './pages/ZakatCalculator';

// Admin Pages
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import ContactMessages from './pages/admin/ContactMessages';
import Applications from './pages/admin/Applications';
import DonationRequests from './pages/admin/DonationRequests';
import CMSManager from './pages/admin/CMSManager';
import SiteSettings from './pages/admin/SiteSettings';
import EmailLogs from './pages/admin/EmailLogs';
import Newsletter from './pages/admin/Newsletter';

// Admin Auth wrappers
import ProtectedRoute from './components/ProtectedRoute';
import AdminLayout from './components/AdminLayout';

// Scroll recovery helper to scroll to top on path changes
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function AppContent() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <div className={isAdmin ? "" : "flex flex-col min-h-screen font-sans bg-slate-50 text-slate-800 antialiased"}>
      {/* Global Header Layout */}
      {!isAdmin && <TopBar />}
      {!isAdmin && <Header />}

      {/* Dynamic Route Pages */}
      <main className={isAdmin ? "" : "flex-grow"}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/credential" element={<Credential />} />
          <Route path="/registration" element={<Registration />} />
          <Route path="/employee-verification" element={<EmployeeVerification />} />
          <Route path="/reports-publications" element={<AuditReport />} />

          {/* Welfare campaigns details */}
          <Route path="/programs" element={<Programs />} />
          <Route path="/programs/:slug" element={<ProgramDetail />} />
          <Route path="/aqua-care" element={<AquaCare />} />
          <Route path="/orphan-care" element={<OrphanCare />} />
          <Route path="/hunger-care" element={<HungerCare />} />
          <Route path="/disaster-relief" element={<DisasterRelief />} />
          <Route path="/community-care" element={<CommunityCare />} />
          <Route path="/empowerment" element={<Empowerment />} />

          {/* Forms and partnerships */}
          <Route path="/contact-us" element={<ContactUs />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/become-volunteer" element={<BecomeVolunteer />} />
          <Route path="/become-csr-partners" element={<BecomeCsrPartner />} />
          <Route path="/become-executive-member" element={<BecomeExecutiveMember />} />
          <Route path="/become-partner" element={<BecomePartner />} />

          {/* Media / General */}
          <Route path="/our-blogs" element={<Blogs />} />
          <Route path="/our-gallery" element={<Gallery />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/ways-to-donate" element={<WaysToDonate />} />
          <Route path="/donate" element={<DonateOnline />} />
          <Route path="/payment-demo" element={<PaymentDemo />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />
          <Route path="/payment-failed" element={<PaymentFailed />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-conditions" element={<TermsConditions />} />
          <Route path="/zakat-calculator" element={<ZakatCalculator />} />

          {/* Admin Portal Routes */}
          <Route path="/admin/login" element={<Login />} />
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <Routes>
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="contact-messages" element={<ContactMessages />} />
                    <Route path="applications" element={<Applications />} />
                    <Route path="donation-requests" element={<DonationRequests />} />
                    <Route path="programs" element={<CMSManager />} />
                    <Route path="campaigns" element={<CMSManager />} />
                    <Route path="blogs" element={<CMSManager />} />
                    <Route path="gallery" element={<CMSManager />} />
                    <Route path="faqs" element={<CMSManager />} />
                    <Route path="employees" element={<CMSManager />} />
                    <Route path="audit-reports" element={<CMSManager />} />
                    <Route path="registrations" element={<CMSManager />} />
                    <Route path="email-templates" element={<CMSManager />} />
                    <Route path="settings" element={<SiteSettings />} />
                    <Route path="email-logs" element={<EmailLogs />} />
                    <Route path="newsletter" element={<Newsletter />} />
                  </Routes>
                </AdminLayout>
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>

      {/* Global Footer Layout */}
      {!isAdmin && <Footer />}

      {/* Floating WhatsApp Contact Widget */}
      {!isAdmin && (
        <a
          href={contactInfo.whatsappPrimaryLink}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-6 right-6 z-40 bg-emerald-500 hover:bg-emerald-600 text-white p-3.5 rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-95 group shadow-emerald-500/25 border border-emerald-400/20"
          title="Connect with PWO WhatsApp"
        >
          <span className="absolute right-full mr-2.5 bg-slate-900 text-white text-[10px] font-bold py-1.5 px-3 rounded-xl shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity uppercase tracking-wider whitespace-nowrap">
            Support Chat Online
          </span>
          <WhatsappIcon size={22} className="relative z-10" />
          <span className="absolute inset-0 rounded-full bg-emerald-500 ping-slow opacity-30 z-0" />
        </a>
      )}
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppContent />
    </Router>
  );
}
