// src/App.jsx
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import AboutPage from "./pages/About";
import Contact from "./pages/Contact";
import Appointment from "./pages/Appointment";
import AdminInquiries from "./pages/AdminInquiries";
import AdminAppointments from "./pages/AdminAppointments";

import Startup from "./pages/services/StartupTaxCompliance"
import Research from "./pages/services/Research"

import NriTaxCompliance from "./pages/services/NriTaxCompliance";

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

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#F7F6F1] text-[#10233D]">
        <Navbar />
        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services/startup-tax" element={<Startup />} />
          <Route path="/services/nri-income-tax" element={<NriTaxCompliance />} />
          <Route path="/resources/research" element={<Research />} />
          <Route path="/research" element={<Research />} />

          <Route path="/admin/inquiries" element={<AdminInquiries />} />
          <Route path="/appointment" element={<Appointment />} />
          <Route path="/admin/appointments" element={<AdminAppointments />} />
          {/* <Route path="/appointment" element={<PageShell title="Appointment" />} /> */}
          <Route path="/services" element={<PageShell title="All Services" />} />
          {/* <Route path="/resources/research" element={<PageShell title="Research" />} /> */}
          <Route path="/resources/insights" element={<PageShell title="Insights" />} />
          <Route path="/resources/qa" element={<PageShell title="Question & Answer" />} />
          <Route path="/tools/tool-one" element={<PageShell title="Tool One" />} />
          <Route path="/tools/tool-two" element={<PageShell title="Tool Two" />} />
          <Route path="/tools/tool-three" element={<PageShell title="Tool Three" />} />
          <Route path="/notices/:type" element={<PageShell title="Notice Desk" />} />
          <Route path="*" element={<Home />} />
        </Routes>
         <Footer /> 
      </div>
    </BrowserRouter>
  );
}
