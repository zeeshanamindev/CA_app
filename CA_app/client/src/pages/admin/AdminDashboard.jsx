import React, { useState } from "react";
import AdminInquiries from "./AdminInquiries";
import AdminAppointments from "./AdminAppointments";
import AdminContactGst from "./AdminContactGst";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("inquiries"); // "inquiries" | "appointments" | "gst"
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navItems = [
    {
      id: "inquiries",
      label: "Inquiries",
      desc: "Contact form leads",
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      ),
    },
    {
      id: "appointments",
      label: "Appointments",
      desc: "15-min call bookings",
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      ),
    },
    {
      id: "gst",
      label: "GST Leads",
      desc: "Calculator & filing queries",
      icon: (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <rect x="4" y="2" width="16" height="20" rx="2" />
          <line x1="8" y1="6" x2="16" y2="6" />
          <line x1="8" y1="10" x2="16" y2="10" />
          <line x1="8" y1="14" x2="12" y2="14" />
          <line x1="8" y1="18" x2="12" y2="18" />
        </svg>
      ),
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#F1F5FB]">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/45 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Left Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col bg-[#0E2C59] text-white transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="border-b border-white/10 px-6 py-5">
          <p className="font-serif text-lg font-medium tracking-tight text-white">
            Vijay R Singh &amp; Co.
          </p>
          <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E8C97A]">
            Admin Dashboard
          </p>
        </div>

        <nav className="flex-1 space-y-2 p-4">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-left transition ${
                  isActive
                    ? "bg-gradient-to-r from-[#DFB14B] to-[#E8C97A] text-[#0B2244] shadow-md"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.icon}
                <div>
                  <span className="block text-sm font-semibold">{item.label}</span>
                  <span
                    className={`block text-[11px] ${
                      isActive ? "text-[#0B2244]/75" : "text-white/50"
                    }`}
                  >
                    {item.desc}
                  </span>
                </div>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-4 text-[11px] text-white/45">
          Connected to MongoDB Atlas
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile Top Bar */}
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
          <div className="font-serif text-base font-semibold text-[#0E2C59]">
            Admin Panel
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="cursor-pointer rounded-lg border border-slate-200 p-2 text-[#0E2C59]"
            aria-label="Open menu"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 12h18M3 6h18M3 18h18" />
            </svg>
          </button>
        </header>

        <main className="flex-1 p-5 sm:p-8">
          <div className="mx-auto max-w-6xl">
            {activeTab === "inquiries" && <AdminInquiries />}
            {activeTab === "appointments" && <AdminAppointments />}
            {activeTab === "gst" && <AdminContactGst />}
          </div>
        </main>
      </div>
    </div>
  );
}