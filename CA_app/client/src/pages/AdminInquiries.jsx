import React, { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5002";
const DEFAULT_KEY = import.meta.env.VITE_ADMIN_API_KEY || "";

export default function AdminInquiries() {
  const [adminKey, setAdminKey] = useState(
    () => DEFAULT_KEY || sessionStorage.getItem("ca_admin_key") || ""
  );
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loadedKey, setLoadedKey] = useState("");
  const [hasLoaded, setHasLoaded] = useState(false);

  const fetchInquiries = async (keyToUse = adminKey) => {
    if (!keyToUse.trim()) {
      setError("Admin API key enter karein.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/inquiries`, {
        headers: { "x-admin-key": keyToUse.trim() },
      });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) {
        sessionStorage.removeItem("ca_admin_key");
        throw new Error("Admin API key match nahi hui. Server ke .env me ADMIN_API_KEY check karke wahi key enter karein.");
      }
      if (!res.ok) throw new Error(data.message || "Unauthorized or failed");
      if (!Array.isArray(data)) throw new Error("Server se inquiries list nahi mili.");
      setInquiries(data);
      setLoadedKey(keyToUse.trim());
      setHasLoaded(true);
      sessionStorage.setItem("ca_admin_key", keyToUse.trim());
    } catch (err) {
      setError(err instanceof TypeError
        ? `Backend se connect nahi ho raha (${API_URL}). Server start karke dobara try karein.`
        : err.message);
      setLoadedKey("");
      setHasLoaded(false);
      setInquiries([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (adminKey) fetchInquiries(adminKey);
  }, []);

  useEffect(() => {
    if (!loadedKey) return undefined;
    const refreshTimer = window.setInterval(() => fetchInquiries(loadedKey), 30000);
    return () => window.clearInterval(refreshTimer);
  }, [loadedKey]);

  const handleStatusChange = async (id, status) => {
    try {
      const res = await fetch(`${API_URL}/api/inquiries/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "x-admin-key": adminKey.trim(),
        },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Status update failed");
      const updated = await res.json();
      setInquiries((prev) => prev.map((item) => (item._id === id ? updated : item)));
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${API_URL}/api/inquiries/${id}`, {
        method: "DELETE",
        headers: { "x-admin-key": adminKey.trim() },
      });
      if (!res.ok) throw new Error("Delete failed");
      setInquiries((prev) => prev.filter((item) => item._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  const filtered =
    statusFilter === "all"
      ? inquiries
      : inquiries.filter((item) => item.status === statusFilter);

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#0b2545]">
              Admin Inquiries Panel
            </h1>
            <p className="text-sm text-slate-500">
              Vijay R. Singh & Co. — Contact Us Submissions
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              type="password"
              value={adminKey}
              onChange={(e) => setAdminKey(e.target.value)}
              placeholder="Enter server ADMIN_API_KEY"
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
            <button
              onClick={() => fetchInquiries(adminKey)}
              className="bg-[#0b2545] text-white text-sm font-semibold px-4 py-2 rounded-lg cursor-pointer"
            >
              Load Data
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {["all", "new", "contacted", "closed"].map((tab) => (
            <button
              key={tab}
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

        {hasLoaded && !error && (
          <p className="text-sm text-slate-600" role="status">
            {inquiries.length === 1 ? "1 inquiry" : `${inquiries.length} inquiries`} loaded from server.
          </p>
        )}

        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm p-3 rounded-lg">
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
                <tr>
                  <td colSpan={7} className="p-6 text-center text-slate-500">
                    Loading...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-6 text-center text-slate-500">
                    {hasLoaded
                      ? "No inquiries found for this filter."
                      : "Enter the server ADMIN_API_KEY above, then click Load Data."}
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item._id}>
                    <td className="p-3 font-medium text-slate-800">
                      {item.firstName} {item.lastName}
                    </td>
                    <td className="p-3 text-slate-600">{item.email}</td>
                    <td className="p-3 text-slate-600">{item.service}</td>
                    <td className="p-3 text-slate-700 max-w-xs truncate" title={item.message}>
                      {item.message}
                    </td>
                    <td className="p-3">
                      <select
                        value={item.status}
                        onChange={(e) => handleStatusChange(item._id, e.target.value)}
                        className="border border-slate-300 rounded px-2 py-1 text-xs bg-white"
                      >
                        <option value="new">new</option>
                        <option value="contacted">contacted</option>
                        <option value="closed">closed</option>
                      </select>
                    </td>
                    <td className="p-3 text-xs text-slate-500">
                      {item.createdAt
                        ? new Date(item.createdAt).toLocaleDateString("en-IN")
                        : "-"}
                    </td>
                    <td className="p-3">
                      <button
                        onClick={() => handleDelete(item._id)}
                        className="text-rose-600 hover:underline text-xs font-semibold cursor-pointer"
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
