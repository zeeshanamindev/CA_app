import React, { useEffect, useMemo, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL?.replace(/\/+$/, "");
const DEFAULT_KEY = import.meta.env.VITE_ADMIN_API_KEY || "";

async function readResponse(response) {
  const body = await response.text();
  let data = {};
  if (body) {
    try {
      data = JSON.parse(body);
    } catch {
      throw new Error(`API ne JSON response nahi diya (HTTP ${response.status}). API URL check karein.`);
    }
  }

  if (!response.ok) {
    const error = new Error(data.message || data.error || `Request failed (HTTP ${response.status})`);
    error.status = response.status;
    throw error;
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

export default function AdminInquiries() {
  const [adminKey, setAdminKey] = useState(
    () => DEFAULT_KEY || sessionStorage.getItem("ca_admin_key") || ""
  );
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState("");
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [loadedKey, setLoadedKey] = useState("");
  const [hasLoaded, setHasLoaded] = useState(false);
  const [selectedInquiry, setSelectedInquiry] = useState(null);

  const fetchInquiries = async (keyToUse = adminKey) => {
    const key = keyToUse.trim();
    if (!API_URL) {
      setError("VITE_API_URL set nahi hai. Client .env ya Vercel environment variables mein backend URL configure karein.");
      return;
    }
    if (!key) {
      setError("Server ka ADMIN_API_KEY enter karke Load Data click karein.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const response = await fetch(`${API_URL}/api/inquiries`, {
        headers: { "x-admin-key": key },
      });
      const payload = await readResponse(response);
      const rows = Array.isArray(payload)
        ? payload
        : Array.isArray(payload.inquiries)
          ? payload.inquiries
          : Array.isArray(payload.data)
            ? payload.data
            : null;
      if (!rows) throw new Error("API response mein inquiries list nahi mili.");

      const normalized = rows.map(normalizeInquiry).filter((item) => item?._id);
      setInquiries(normalized);
      setLoadedKey(key);
      setHasLoaded(true);
      sessionStorage.setItem("ca_admin_key", key);
    } catch (err) {
      if (err.status === 401) {
        sessionStorage.removeItem("ca_admin_key");
        setLoadedKey("");
        setHasLoaded(false);
        setInquiries([]);
        setError("Admin API key match nahi hui. Backend ke ADMIN_API_KEY se verify karein.");
      } else {
        setError(err instanceof TypeError
          ? `Backend se connect nahi ho raha (${API_URL}). Backend URL aur CORS settings check karein.`
          : err.message);
        setLoadedKey("");
        setHasLoaded(false);
        setInquiries([]);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (adminKey) fetchInquiries(adminKey);
    // Fetch once when the page mounts; manual refresh uses the current key.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!loadedKey) return undefined;
    const refreshTimer = window.setInterval(() => fetchInquiries(loadedKey), 30000);
    return () => window.clearInterval(refreshTimer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loadedKey]);

  const handleStatusChange = async (id, status) => {
    setError("");
    try {
      const response = await fetch(`${API_URL}/api/inquiries/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": adminKey.trim(),
        },
        body: JSON.stringify({ status }),
      });
      const updated = normalizeInquiry(await readResponse(response));
      setInquiries((previous) => previous.map((item) => (item._id === id ? updated : item)));
      setSelectedInquiry((previous) => previous?._id === id ? updated : previous);
    } catch (err) {
      setError(err instanceof TypeError
        ? `Backend se connect nahi ho raha (${API_URL}).`
        : err.message);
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
        headers: { "x-admin-key": adminKey.trim() },
      });
      await readResponse(response);
      setInquiries((previous) => previous.filter((row) => row._id !== item._id));
      setSelectedInquiry((previous) => previous?._id === item._id ? null : previous);
    } catch (err) {
      setError(err instanceof TypeError
        ? `Backend se connect nahi ho raha (${API_URL}).`
        : err.message);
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
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#0b2545]">Admin Inquiries Panel</h1>
            <p className="text-sm text-slate-500">Vijay R. Singh &amp; Co. — Contact Us Submissions</p>
          </div>

          <form
            className="flex flex-wrap items-center gap-2"
            onSubmit={(event) => { event.preventDefault(); fetchInquiries(adminKey); }}
          >
            <input
              type="password"
              value={adminKey}
              onChange={(event) => setAdminKey(event.target.value)}
              placeholder="Enter server ADMIN_API_KEY"
              aria-label="Admin API key"
              autoComplete="current-password"
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-[#0b2545] text-white text-sm font-semibold px-4 py-2 rounded-lg cursor-pointer disabled:opacity-60"
            >
              {loading ? "Loading..." : "Load Data"}
            </button>
          </form>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {["all", "new", "contacted", "closed"].map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setStatusFilter(tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold uppercase cursor-pointer ${
                  statusFilter === tab
                    ? "bg-[#d9a043] text-[#0b2545]"
                    : "bg-white border border-slate-200 text-slate-600"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search inquiries..."
            aria-label="Search inquiries"
            className="w-full sm:w-72 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"
          />
        </div>

        {hasLoaded && !error && (
          <p className="text-sm text-slate-600" role="status">
            {inquiries.length} {inquiries.length === 1 ? "inquiry" : "inquiries"} loaded from server.
          </p>
        )}

        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm p-3 rounded-lg" role="alert">
            {error}
          </div>
        )}

        <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#0b2545] text-white text-xs uppercase">
              <tr>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3">Service</th>
                <th className="p-3">Message</th>
                <th className="p-3">Status</th>
                <th className="p-3">Date</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr><td colSpan={7} className="p-6 text-center text-slate-500">Loading inquiries...</td></tr>
              ) : !hasLoaded ? (
                <tr><td colSpan={7} className="p-6 text-center text-slate-500">Enter the server ADMIN_API_KEY above, then click Load Data.</td></tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-6 text-center text-slate-500">
                    {inquiries.length === 0
                      ? "No inquiries have been submitted yet."
                      : "No inquiries match this search or status filter."}
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item._id}>
                    <td className="p-3 font-medium text-slate-800">{item.firstName} {item.lastName}</td>
                    <td className="p-3 text-slate-600">{item.email || "—"}</td>
                    <td className="p-3 text-slate-600">{item.service}</td>
                    <td className="p-3 text-slate-700 max-w-xs truncate" title={item.message}>{item.message || "—"}</td>
                    <td className="p-3">
                      <select
                        value={item.status}
                        onChange={(event) => handleStatusChange(item._id, event.target.value)}
                        aria-label={`Status for ${item.firstName} ${item.lastName}`}
                        className="border border-slate-300 rounded px-2 py-1 text-xs bg-white"
                      >
                        <option value="new">new</option>
                        <option value="contacted">contacted</option>
                        <option value="closed">closed</option>
                      </select>
                    </td>
                    <td className="p-3 text-xs text-slate-500">
                      {item.createdAt && !Number.isNaN(new Date(item.createdAt).getTime())
                        ? new Date(item.createdAt).toLocaleDateString("en-IN")
                        : "—"}
                    </td>
                    <td className="p-3 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setSelectedInquiry(item)}
                        className="mr-3 text-[#0b2545] hover:underline text-xs font-semibold cursor-pointer"
                      >
                        View
                      </button>
                      <button
                        type="button"
                        disabled={deletingId === item._id}
                        onClick={() => handleDelete(item)}
                        className="text-rose-600 hover:underline text-xs font-semibold cursor-pointer disabled:opacity-60"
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

      {selectedInquiry && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/50 p-4"
          role="presentation"
          onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedInquiry(null); }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="inquiry-detail-title"
            className="w-full max-w-xl rounded-xl border border-slate-200 bg-white p-5 shadow-2xl sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="inquiry-detail-title" className="text-xl font-bold text-[#0b2545]">Inquiry details</h2>
                <p className="mt-1 text-sm text-slate-500">{selectedInquiry.createdAt ? new Date(selectedInquiry.createdAt).toLocaleString("en-IN") : "Date unavailable"}</p>
              </div>
              <button type="button" onClick={() => setSelectedInquiry(null)} className="rounded-lg px-2 py-1 text-slate-500 hover:bg-slate-100" aria-label="Close details">✕</button>
            </div>
            <dl className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              <div><dt className="font-semibold text-slate-500">Name</dt><dd className="mt-1 text-slate-800">{selectedInquiry.firstName} {selectedInquiry.lastName}</dd></div>
              <div><dt className="font-semibold text-slate-500">Email</dt><dd className="mt-1 break-all text-slate-800">{selectedInquiry.email || "—"}</dd></div>
              <div><dt className="font-semibold text-slate-500">Phone</dt><dd className="mt-1 text-slate-800">{selectedInquiry.phone || "—"}</dd></div>
              <div><dt className="font-semibold text-slate-500">Service</dt><dd className="mt-1 text-slate-800">{selectedInquiry.service}</dd></div>
              <div className="sm:col-span-2"><dt className="font-semibold text-slate-500">Message</dt><dd className="mt-1 whitespace-pre-wrap break-words text-slate-800">{selectedInquiry.message || "—"}</dd></div>
            </dl>
            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
              <label className="flex items-center gap-2 text-sm text-slate-600">
                Status
                <select
                  value={selectedInquiry.status}
                  onChange={(event) => handleStatusChange(selectedInquiry._id, event.target.value)}
                  className="border border-slate-300 rounded px-2 py-1 text-xs bg-white"
                >
                  <option value="new">new</option>
                  <option value="contacted">contacted</option>
                  <option value="closed">closed</option>
                </select>
              </label>
              <button type="button" onClick={() => setSelectedInquiry(null)} className="rounded-lg bg-[#0b2545] px-4 py-2 text-sm font-semibold text-white">Close</button>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
