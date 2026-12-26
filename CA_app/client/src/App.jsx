// src/App.jsx
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Chatbot from "./components/Chatbot";
import Home from "./pages/Home";
import AboutPage from "./pages/About";
import Contact from "./pages/Contact";
import Appointment from "./pages/Appointment";
import AdminInquiries from "./pages/AdminInquiries";
import AdminAppointments from "./pages/AdminAppointments";
import ServicesPage from "./pages/ServicesPage";
import Startup from "./pages/services/StartupTaxCompliance";
import Research from "./pages/services/Research";
import AdminDashboard from "./pages/admin/AdminDashboard";
import NriTaxCompliance from "./pages/services/NriTaxCompliance";

// services 
import IndividualIncomeTaxFiling from "./pages/services/IndividualIncomeTaxFiling";
import AdvanceTaxCapitalGains from "./pages/services/AdvanceTaxCapitalGains";
import IncomeTaxNoticesAppeals from "./pages/services/IncomeTaxNoticesAppeals";
import IncomeTaxScrutinyAssessment from "./pages/services/IncomeTaxScrutinyAssessment";
import GstRegistrationReturns from "./pages/services/GstRegistrationReturns";
import GstAnnualReturn from "./pages/services/GstAnnualReturn";
import FreelancerGstCompliance from "./pages/services/FreelancerGstCompliance";
import GstNoticesAppeals from "./pages/services/GstNoticesAppeals";
import NriPropertySale from "./pages/services/NriPropertySale";
import ReturningNriRnor from "./pages/services/ReturningNriRnor";
import InternationalTaxTransferPricing from "./pages/services/InternationalTaxTransferPricing";
// import IndiaEntrySubsidiary from "/service./pages/services/IndiaEntrySubsidiary";
// import IndiaEntrySubsidiary from "./pages/services/IndiaEntrySubsidiary";

// Tools 
import GstCalculator from "./pages/GstCalculator";
import ContactGst from "./pages/ContactGst";

function PageShell({ title }) {
  return (
    <main className="mx-auto max-w-5xl px-6 py-20 text-[#10233D]">
      <h1 className="font-editorial text-4xl font-semibold">{title}</h1>
      <p className="mt-3 text-sm text-[#10233D]/75">
        Connect your existing {title} page component here.
      </p>
    </main>
  );
}

function AppContent() {
  const location = useLocation();
  // /admin, /admin/inquiries, /admin/appointments par true hoga
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <div className="min-h-screen bg-[#F7F6F1] text-[#10233D]">
      {!isAdminRoute && <Navbar />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/startup-tax" element={<Startup />} />
        <Route path="/services/nri-income-tax" element={<NriTaxCompliance />} />
        <Route path="/services/service/international-tax-and-transfer-pricing" element={<InternationalTaxTransferPricing />} />
        <Route path="/resources/research" element={<Research />} />
        <Route path="/research" element={<Research />} />
        <Route path="/appointment" element={<Appointment />} />

        {/* Admin Routes (No Navbar & No Footer) */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/inquiries" element={<AdminInquiries />} />
        <Route path="/admin/appointments" element={<AdminAppointments />} />

        <Route path="/resources/insights" element={<PageShell title="Insights" />} />
        <Route path="/resources/qa" element={<PageShell title="Question & Answer" />} />
        <Route path="/tools/tool-one" element={<PageShell title="Tool One" />} />
        <Route path="/tools/tool-two" element={<PageShell title="Tool Two" />} />
        <Route path="/tools/tool-three" element={<PageShell title="Tool Three" />} />
        <Route path="/tools/gst-calculator" element={<PageShell title="GST Calculator" />} />
        <Route path="/tools/hsn-finder" element={<PageShell title="HSN Finder" />} />
        <Route path="/tools/checklist" element={<PageShell title="Checklist" />} />
        <Route path="/notices/:type" element={<PageShell title="Notice Desk" />} />
        <Route path="*" element={<Home />} />


        {/* ========== services ========== */}
        <Route path="/service/individual-income-tax-filing" element={<IndividualIncomeTaxFiling />}/>
        <Route path="/service/advance-tax-capital-gains-planning" element={<AdvanceTaxCapitalGains />}/>
        <Route path="/service/income-tax-notices-and-appeals" element={<IncomeTaxNoticesAppeals />}/>
        <Route path="/service/income-tax-scrutiny-assessment" element={<IncomeTaxScrutinyAssessment />}/>
        <Route path="/service/gst-registration-and-returns" element={<GstRegistrationReturns />}/>
        <Route path="/service/gst-annual-return-and-reconciliation" element={<GstAnnualReturn />} />
        <Route  path="/service/freelancer-gst-compliance" element={<FreelancerGstCompliance />}/>
        <Route  path="/service/gst-notices-and-appeals"  element={<GstNoticesAppeals />}/>
        <Route  path="/service/nri-property-sale-repatriation"  element={<NriPropertySale />}/>
        <Route path="/service/returning-nri-rnor-planning" element={<ReturningNriRnor />}/>
        <Route path="/service/international-tax-and-transfer-pricing" element={<InternationalTaxTransferPricing />}/>
       {/* <Route
  path="/india-entry-foreign-subsidiary-setup"
  element={<IndiaEntrySubsidiary />}
/> */}


{/* ===== Tools ====== */}
<Route path="/gst-calculator" element={<GstCalculator />} />
  <Route path="/contactgst" element={<ContactGst />} />


      </Routes>

      {!isAdminRoute && (
        <>
          <Footer />
          <a
            href="https://wa.me/919820723829?text=Hello%20Vijay%20R%20Singh%20%26%20Co.%2C%20I%20would%20like%20to%20ask%20about%20your%20services."
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Vijay R Singh & Co. on WhatsApp"
            className="fixed bottom-20 right-4 z-[71] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#1ebe5d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] sm:bottom-24 sm:right-6"
          >
            <svg className="h-7 w-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.52 3.48A11.83 11.83 0 0 0 12.08 0C5.5 0 .14 5.35.14 11.94c0 2.1.55 4.15 1.6 5.96L0 24l6.26-1.64a11.9 11.9 0 0 0 5.82 1.48h.01c6.58 0 11.94-5.36 11.94-11.94 0-3.19-1.24-6.19-3.51-8.42ZM12.09 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.98.99-3.63-.24-.37a9.87 9.87 0 0 1-1.52-5.25c0-5.47 4.45-9.92 9.92-9.92 2.65 0 5.14 1.03 7.01 2.91a9.86 9.86 0 0 1 2.9 7.02c0 5.47-4.45 9.92-9.93 9.92Zm5.45-7.43c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.5 1.69.64.71.23 1.36.2 1.87.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
            </svg>
          </a>
          <Chatbot />
        </>
      )}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
