import React, { useEffect, useMemo, useState } from "react";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5002").replace(/\/+$/, "");
const ADMIN_KEY = import.meta.env.VITE_ADMIN_API_KEY || "";

const STATUS_BADGE = {
  booked: "bg-blue-50 text-blue-700 ring-blue-600/20",
  completed: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  cancelled: "bg-rose-50 text-rose-700 ring-rose-600/20",
};

export default function AdminAppointments() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");

  const getHeaders = (extra = {}) => ({
    ...extra,
    ...(ADMIN_KEY ? { "x-admin-key": ADMIN_KEY } : {}),
  });

  const loadRows = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/appointments`, {
        headers: getHeaders(),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to load appointments");
      setRows(Array.isArray(data) ? data : data.appointments || data.data || []);
    } catch (err) {
      setError(
        err instanceof TypeError
          ? `Unable to connect to backend (${API_URL}).`
          : err.message
      );
      setRows([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRows();
    const timer = window.setInterval(loadRows, 30000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateStatus = async (id, status) => {
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/appointments/${id}/status`, {
        method: "PATCH",
        headers: getHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Failed to update status");
      const updated = await res.json();
      setRows((prev) => prev.map((r) => (r._id === id ? updated : r)));
    } catch (err) {
      setError(err.message);
    }
  };

  const removeRow = async (r) => {
    if (!window.confirm(`Delete appointment for ${r.name || r.email}?`)) return;
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/appointments/${r._id}`, {
        method: "DELETE",
        headers: getHeaders(),
      });
      if (!res.ok) throw new Error("Failed to delete appointment");
      setRows((prev) => prev.filter((item) => item._id !== r._id));
    } catch (err) {
      setError(err.message);
    }
  };

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return rows.filter((r) => {
      const matchesStatus = statusFilter === "all" || r.status === statusFilter;
      const searchable = [r.name, r.email, r.date, r.timeSlot, r.meetingMode, r.role, r.helpWith]
        .join(" ")
        .toLowerCase();
      return matchesStatus && (!query || searchable.includes(query));
    });
  }, [rows, search, statusFilter]);

  return (
    <div className="space-y-5">
      {/* Header & Refresh */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-medium text-[#0E2C59]">Booked Appointments</h2>
          <p className="text-sm text-slate-500">
            {rows.length} total 15-minute consultation {rows.length === 1 ? "booking" : "bookings"}
          </p>
        </div>
        <button
          type="button"
          onClick={loadRows}
          disabled={loading}
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0E2C59] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#163F7A] disabled:opacity-60"
        >
          <svg className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
            <path d="M21 3v5h-5" />
          </svg>
          {loading ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {["all", "booked", "completed", "cancelled"].map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setStatusFilter(tab)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wide transition ${
                statusFilter === tab
                  ? "bg-[#DFB14B] text-[#0E2C59] shadow-xs"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-[#0E2C59]/30"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search client, date, topic..."
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm shadow-xs outline-none focus:border-[#1B4E96] sm:w-72"
        />
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700" role="alert">
          {error}
        </div>
      )}

      {/* Responsive Table */}
      <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-[#0E2C59] text-[11px] font-semibold uppercase tracking-wider text-white">
              <tr>
                <th className="px-4 py-3.5">Date &amp; Time</th>
                <th className="px-4 py-3.5">Client</th>
                <th className="px-4 py-3.5">Mode / Role</th>
                <th className="px-4 py-3.5">Topic</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading && rows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">
                    Loading appointments...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">
                    {rows.length === 0
                      ? "No appointments yet."
                      : "No appointments match your filter or search."}
                  </td>
                </tr>
              ) : (
                filtered.map((r) => (
                  <tr key={r._id} className="transition hover:bg-slate-50/80">
                    <td className="px-4 py-3.5 whitespace-nowrap">
                      <span className="font-semibold text-[#0E2C59]">{r.date}</span>
                      <span className="ml-1.5 text-xs text-slate-500">• {r.timeSlot}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="font-semibold text-[#0E2C59]">{r.name}</div>
                      <div className="text-xs text-slate-500">{r.email}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="inline-block rounded-lg bg-[#E8EEF7] px-2.5 py-1 text-xs font-medium text-[#1B4E96]">
                        {r.meetingMode} — {r.role}
                      </span>
                    </td>
                    <td className="max-w-xs truncate px-4 py-3.5 text-slate-600" title={r.helpWith}>
                      {r.helpWith || "—"}
                    </td>
                    <td className="px-4 py-3.5">
                      <select
                        value={r.status}
                        onChange={(e) => updateStatus(r._id, e.target.value)}
                        className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 outline-none ${STATUS_BADGE[r.status] || STATUS_BADGE.booked}`}
                      >
                        <option value="booked">booked</option>
                        <option value="completed">completed</option>
                        <option value="cancelled">cancelled</option>
                      </select>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <button
                        type="button"
                        onClick={() => removeRow(r)}
                        className="cursor-pointer text-xs font-semibold text-rose-600 hover:underline"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}