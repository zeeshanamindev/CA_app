// src/components/admin/AdminContactGst.jsx
import React, { useEffect, useState, useMemo } from "react";

const STATUS_BADGES = {
  New: "bg-blue-50 text-blue-700 border-blue-200",
  Contacted: "bg-amber-50 text-amber-700 border-amber-200",
  Closed: "bg-emerald-50 text-emerald-700 border-emerald-200",
};

const formatDate = (iso) => {
  if (!iso) return "-";
  return new Date(iso).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function AdminContactGst() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

  const fetchRecords = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await fetch(`${API_URL}/api/contact-gst`);
      const result = await res.json();
      if (!res.ok || !result.success) {
        throw new Error(result.message || "Failed to fetch GST leads.");
      }
      setRecords(result.data || []);
    } catch (err) {
      setError(err.message || "Server connection error.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);

  const handleStatusChange = async (id, newStatus) => {
    try {
      const res = await fetch(`${API_URL}/api/contact-gst/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const result = await res.json();
      if (!res.ok || !result.success) throw new Error(result.message);

      setRecords((prev) =>
        prev.map((item) => (item._id === id ? { ...item, status: newStatus } : item))
      );
    } catch (err) {
      alert(err.message || "Failed to update status.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this GST inquiry?")) return;
    try {
      const res = await fetch(`${API_URL}/api/contact-gst/${id}`, {
        method: "DELETE",
      });
      const result = await res.json();
      if (!res.ok || !result.success) throw new Error(result.message);

      setRecords((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      alert(err.message || "Failed to delete record.");
    }
  };

  const filteredRecords = useMemo(() => {
    return records.filter((item) => {
      const matchesStatus = statusFilter === "All" || item.status === statusFilter;
      const q = search.toLowerCase().trim();
      const matchesSearch =
        !q ||
        item.fullName?.toLowerCase().includes(q) ||
        item.whatsapp?.toLowerCase().includes(q) ||
        item.referenceId?.toLowerCase().includes(q) ||
        item.service?.toLowerCase().includes(q);
      return matchesStatus && matchesSearch;
    });
  }, [records, search, statusFilter]);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-[#0B1C40]">
            GST Consultation Leads
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Total Records: <span className="font-semibold text-slate-700">{records.length}</span>
          </p>
        </div>

        <button
          onClick={fetchRecords}
          className="px-4 py-2 rounded-lg bg-[#0B1C40] text-white text-xs font-semibold hover:bg-[#162f66] transition cursor-pointer self-start sm:self-auto"
        >
          ↻ Refresh
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, phone, ref ID, service..."
          className="flex-1 px-3.5 py-2 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-[#0B1C40]"
        />
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3.5 py-2 rounded-lg border border-slate-300 text-sm bg-white focus:outline-none focus:border-[#0B1C40]"
        >
          <option value="All">All Status</option>
          <option value="New">New</option>
          <option value="Contacted">Contacted</option>
          <option value="Closed">Closed</option>
        </select>
      </div>

      {/* Content */}
      {loading ? (
        <div className="py-12 text-center text-sm text-slate-500">
          Loading GST consultation requests...
        </div>
      ) : error ? (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm">
          {error}
        </div>
      ) : filteredRecords.length === 0 ? (
        <div className="py-12 text-center text-sm text-slate-500">
          No GST consultation records found.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-slate-50 border-y border-slate-200 text-slate-600 text-xs uppercase tracking-wider">
                <th className="py-3 px-3">Ref ID</th>
                <th className="py-3 px-3">Client</th>
                <th className="py-3 px-3">Business &amp; Service</th>
                <th className="py-3 px-3">Calculator Data</th>
                <th className="py-3 px-3">Date</th>
                <th className="py-3 px-3">Status</th>
                <th className="py-3 px-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRecords.map((item) => (
                <tr key={item._id} className="hover:bg-slate-50/70 transition">
                  <td className="py-3 px-3 font-mono text-xs font-semibold text-[#0B1C40]">
                    {item.referenceId}
                  </td>
                  <td className="py-3 px-3">
                    <p className="font-semibold text-slate-800">{item.fullName}</p>
                    <a
                      href={`https://wa.me/91${item.whatsapp}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xs text-emerald-600 hover:underline font-medium"
                    >
                      +91 {item.whatsapp} (WhatsApp)
                    </a>
                  </td>
                  <td className="py-3 px-3">
                    <p className="text-xs font-medium text-slate-800">{item.service}</p>
                    <p className="text-[11px] text-slate-500">{item.businessType}</p>
                  </td>
                  <td className="py-3 px-3 text-xs">
                    {item.calculation?.fromCalculator ? (
                      <div className="bg-amber-50 border border-amber-200 rounded-lg px-2.5 py-1.5 text-amber-900">
                        <p className="font-semibold">
                          ₹{Number(item.calculation.amount).toLocaleString("en-IN")} @ {item.calculation.gstRate}%
                        </p>
                        <p className="text-[11px]">
                          {item.calculation.mode} → ₹{Number(item.calculation.gross).toLocaleString("en-IN")}
                        </p>
                      </div>
                    ) : (
                      <span className="text-slate-400">Direct Form</span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-xs text-slate-500 whitespace-nowrap">
                    {formatDate(item.createdAt)}
                  </td>
                  <td className="py-3 px-3">
                    <select
                      value={item.status}
                      onChange={(e) => handleStatusChange(item._id, e.target.value)}
                      className={`text-xs font-semibold px-2.5 py-1 rounded-full border cursor-pointer focus:outline-none ${
                        STATUS_BADGES[item.status] || STATUS_BADGES.New
                      }`}
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Closed">Closed</option>
                    </select>
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button
                      onClick={() => handleDelete(item._id)}
                      className="text-xs font-medium text-red-600 hover:text-red-800 hover:underline cursor-pointer"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}