import React, { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5002";
const DEFAULT_KEY = import.meta.env.VITE_ADMIN_API_KEY || "";

export default function AdminAppointments() {
  const [adminKey, setAdminKey] = useState(
    () => sessionStorage.getItem("ca_admin_key") || DEFAULT_KEY
  );
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const loadRows = async (key = adminKey) => {
    if (!key.trim()) return setError("Admin key enter karein.");
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/appointments`, {
        headers: { "x-admin-key": key.trim() },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed to load");
      setRows(data);
      sessionStorage.setItem("ca_admin_key", key.trim());
    } catch (err) {
      setError(err.message);
      setRows([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (adminKey) loadRows(adminKey);
  }, []);

  const updateStatus = async (id, status) => {
    const res = await fetch(`${API_URL}/api/appointments/${id}/status`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-key": adminKey.trim(),
      },
      body: JSON.stringify({ status }),
    });
    if (res.ok) {
      const updated = await res.json();
      setRows((prev) => prev.map((r) => (r._id === id ? updated : r)));
    }
  };

  const removeRow = async (id) => {
    const res = await fetch(`${API_URL}/api/appointments/${id}`, {
      method: "DELETE",
      headers: { "x-admin-key": adminKey.trim() },
    });
    if (res.ok) setRows((prev) => prev.filter((r) => r._id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-6xl mx-auto space-y-5">
        <div className="bg-white rounded-xl border border-slate-200 p-5 flex flex-wrap justify-between items-end gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#0b2545]">
              Admin Appointments Panel
            </h1>
            <p className="text-sm text-slate-500">
              Booked 15-Minute Meetings (`appointments` collection)
            </p>
          </div>
          <div className="flex gap-2">
            <input
              type="password"
              value={adminKey}
              onChange={(e) => setAdminKey(e.target.value)}
              placeholder="x-admin-key"
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
            <button
              onClick={() => loadRows(adminKey)}
              className="bg-[#0b2545] text-white text-sm font-semibold px-4 py-2 rounded-lg cursor-pointer"
            >
              Refresh
            </button>
          </div>
        </div>

        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-700 text-sm p-3 rounded-lg">
            {error}
          </div>
        )}

        <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#0b2545] text-white text-xs uppercase">
              <tr>
                <th className="p-3">Date &amp; Time</th>
                <th className="p-3">Client</th>
                <th className="p-3">Mode / Role</th>
                <th className="p-3">Topic</th>
                <th className="p-3">Status</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-slate-500">
                    Loading...
                  </td>
                </tr>
              ) : rows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-slate-500">
                    No appointments yet.
                  </td>
                </tr>
              ) : (
                rows.map((r) => (
                  <tr key={r._id}>
                    <td className="p-3 font-semibold text-[#0b2545]">
                      {r.date} • {r.timeSlot}
                    </td>
                    <td className="p-3">
                      <div className="font-medium">{r.name}</div>
                      <div className="text-xs text-slate-500">{r.email}</div>
                    </td>
                    <td className="p-3 text-xs text-slate-600">
                      {r.meetingMode} — {r.role}
                    </td>
                    <td className="p-3 text-slate-700 max-w-xs truncate">
                      {r.helpWith || "-"}
                    </td>
                    <td className="p-3">
                      <select
                        value={r.status}
                        onChange={(e) => updateStatus(r._id, e.target.value)}
                        className="border border-slate-300 rounded px-2 py-1 text-xs bg-white"
                      >
                        <option value="booked">booked</option>
                        <option value="completed">completed</option>
                        <option value="cancelled">cancelled</option>
                      </select>
                    </td>
                    <td className="p-3">
                      <button
                        onClick={() => removeRow(r._id)}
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
