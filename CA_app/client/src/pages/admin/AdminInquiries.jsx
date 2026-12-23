import React, { useEffect, useMemo, useState } from "react";

const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:5002").replace(/\/+$/, "");
const ADMIN_KEY = import.meta.env.VITE_ADMIN_API_KEY || "";

async function readResponse(response) {
  const body = await response.text();
  let data = {};
  if (body) {
    try {
      data = JSON.parse(body);
    } catch {
      throw new Error(`API did not return JSON (HTTP ${response.status}). Check API URL.`);
    }
  }
  if (!response.ok) {
    throw new Error(data.message || data.error || `Request failed (HTTP ${response.status})`);
  }
  return data;
}

function normalizeInquiry(record) {
  if (!record || typeof record !== "object") return null;
  const firstName = record.firstName || record.name || "";
  const nameParts = String(firstName).trim().split(/\s+/).filter(Boolean);
  return {
    ...record,
    _id: record._id || record.id,
    firstName: record.firstName || nameParts.shift() || "",
    lastName: record.lastName || nameParts.join(" "),
    email: record.email || "",
    phone: record.phone || "",
    service: record.service || record.topic || "General Inquiry",
    message: record.message || record.description || "",
    status: ["new", "contacted", "closed"].includes(record.status) ? record.status : "new",
  };
}

const STATUS_BADGE = {
  new: "bg-amber-50 text-amber-700 ring-amber-600/20",
  contacted: "bg-blue-50 text-blue-700 ring-blue-600/20",
  closed: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
};

export default function AdminInquiries() {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState("");
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedInquiry, setSelectedInquiry] = useState(null);

  const getHeaders = (extra = {}) => ({
    ...extra,
    ...(ADMIN_KEY ? { "x-admin-key": ADMIN_KEY } : {}),
  });

  const fetchInquiries = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${API_URL}/api/inquiries`, {
        headers: getHeaders(),
      });
      const payload = await readResponse(response);
      const rows = Array.isArray(payload)
        ? payload
        : Array.isArray(payload.inquiries)
          ? payload.inquiries
          : Array.isArray(payload.data)
            ? payload.data
            : [];
      setInquiries(rows.map(normalizeInquiry).filter((item) => item?._id));
    } catch (err) {
      setError(
        err instanceof TypeError
          ? `Unable to connect to backend (${API_URL}).`
          : err.message
      );
      setInquiries([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
    const timer = window.setInterval(fetchInquiries, 30000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleStatusChange = async (id, status) => {
    setError("");
    try {
      const response = await fetch(`${API_URL}/api/inquiries/${id}/status`, {
        method: "PATCH",
        headers: getHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ status }),
      });
      const updated = normalizeInquiry(await readResponse(response));
      setInquiries((prev) => prev.map((item) => (item._id === id ? updated : item)));
      setSelectedInquiry((prev) => (prev?._id === id ? updated : prev));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (item) => {
    const name = `${item.firstName} ${item.lastName}`.trim() || item.email;
    if (!window.confirm(`Delete inquiry from ${name}? This cannot be undone.`)) return;

    setDeletingId(item._id);
    setError("");
    try {
      const response = await fetch(`${API_URL}/api/inquiries/${item._id}`, {
        method: "DELETE",
        headers: getHeaders(),
      });
      await readResponse(response);
      setInquiries((prev) => prev.filter((row) => row._id !== item._id));
      setSelectedInquiry((prev) => (prev?._id === item._id ? null : prev));
    } catch (err) {
      setError(err.message);
    } finally {
      setDeletingId("");
    }
  };

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return inquiries.filter((item) => {
      const matchesStatus = statusFilter === "all" || item.status === statusFilter;
      const searchable = [item.firstName, item.lastName, item.email, item.phone, item.service, item.message]
        .join(" ")
        .toLowerCase();
      return matchesStatus && (!query || searchable.includes(query));
    });
  }, [inquiries, search, statusFilter]);

  return (
    <div className="space-y-5">
      {/* Header & Refresh */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-serif text-2xl font-medium text-[#0E2C59]">Contact Inquiries</h2>
          <p className="text-sm text-slate-500">
            {inquiries.length} total {inquiries.length === 1 ? "submission" : "submissions"} from Contact Us form
          </p>
        </div>
        <button
          type="button"
          onClick={fetchInquiries}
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
          {["all", "new", "contacted", "closed"].map((tab) => (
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
          placeholder="Search name, email, service..."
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
                <th className="px-4 py-3.5">Client</th>
                <th className="px-4 py-3.5">Service</th>
                <th className="px-4 py-3.5">Message</th>
                <th className="px-4 py-3.5">Status</th>
                <th className="px-4 py-3.5">Date</th>
                <th className="px-4 py-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading && inquiries.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">
                    Loading inquiries...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">
                    {inquiries.length === 0
                      ? "No inquiries have been submitted yet."
                      : "No inquiries match your filter or search."}
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item._id} className="transition hover:bg-slate-50/80">
                    <td className="px-4 py-3.5">
                      <div className="font-semibold text-[#0E2C59]">
                        {item.firstName} {item.lastName}
                      </div>
                      <div className="text-xs text-slate-500">{item.email || "—"}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="inline-block rounded-lg bg-[#E8EEF7] px-2.5 py-1 text-xs font-medium text-[#1B4E96]">
                        {item.service}
                      </span>
                    </td>
                    <td className="max-w-xs truncate px-4 py-3.5 text-slate-600" title={item.message}>
                      {item.message || "—"}
                    </td>
                    <td className="px-4 py-3.5">
                      <select
                        value={item.status}
                        onChange={(e) => handleStatusChange(item._id, e.target.value)}
                        className={`cursor-pointer rounded-full px-3 py-1 text-xs font-semibold capitalize ring-1 outline-none ${STATUS_BADGE[item.status]}`}
                      >
                        <option value="new">new</option>
                        <option value="contacted">contacted</option>
                        <option value="closed">closed</option>
                      </select>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-slate-500 whitespace-nowrap">
                      {item.createdAt && !Number.isNaN(new Date(item.createdAt).getTime())
                        ? new Date(item.createdAt).toLocaleDateString("en-IN")
                        : "—"}
                    </td>
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setSelectedInquiry(item)}
                        className="mr-3 cursor-pointer text-xs font-semibold text-[#1B4E96] hover:underline"
                      >
                        View
                      </button>
                      <button
                        type="button"
                        disabled={deletingId === item._id}
                        onClick={() => handleDelete(item)}
                        className="cursor-pointer text-xs font-semibold text-rose-600 hover:underline disabled:opacity-50"
                      >
                        {deletingId === item._id ? "Deleting..." : "Delete"}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Detail Modal */}
      {selectedInquiry && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) setSelectedInquiry(null);
          }}
        >
          <section className="w-full max-w-xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-serif text-xl font-medium text-[#0E2C59]">Inquiry Details</h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  {selectedInquiry.createdAt
                    ? new Date(selectedInquiry.createdAt).toLocaleString("en-IN")
                    : "Date unavailable"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedInquiry(null)}
                className="cursor-pointer rounded-lg px-2.5 py-1 text-slate-500 hover:bg-slate-100"
              >
                ✕
              </button>
            </div>
            <dl className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">Name</dt>
                <dd className="mt-1 font-medium text-[#0E2C59]">
                  {selectedInquiry.firstName} {selectedInquiry.lastName}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">Email</dt>
                <dd className="mt-1 break-all text-slate-700">{selectedInquiry.email || "—"}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">Phone</dt>
                <dd className="mt-1 text-slate-700">{selectedInquiry.phone || "—"}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">Service</dt>
                <dd className="mt-1 text-slate-700">{selectedInquiry.service}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold uppercase tracking-wide text-slate-400">Message</dt>
                <dd className="mt-1 whitespace-pre-wrap break-words rounded-xl bg-slate-50 p-3 text-slate-700">
                  {selectedInquiry.message || "—"}
                </dd>
              </div>
            </dl>
            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
              <select
                value={selectedInquiry.status}
                onChange={(e) => handleStatusChange(selectedInquiry._id, e.target.value)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium"
              >
                <option value="new">new</option>
                <option value="contacted">contacted</option>
                <option value="closed">closed</option>
              </select>
              <button
                type="button"
                onClick={() => setSelectedInquiry(null)}
                className="cursor-pointer rounded-xl bg-[#0E2C59] px-5 py-2 text-xs font-semibold text-white"
              >
                Close
              </button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}