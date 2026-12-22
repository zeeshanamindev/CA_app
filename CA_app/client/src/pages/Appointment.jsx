import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Calendar as CalendarIcon,
  CheckCircle2,
  Clock,
  Globe,
  Phone,
  Video,
} from "lucide-react";
import caImg from "../assets/images/cs_startup_image.jpg";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5002";

async function readApiJson(response) {
  const body = await response.text();
  let data;
  try {
    data = body ? JSON.parse(body) : {};
  } catch {
    throw new Error(
      `Appointment API ne JSON return nahi kiya (HTTP ${response.status}). Backend route ya API URL check karein.`
    );
  }
  if (!response.ok) throw new Error(data.message || `Request failed (HTTP ${response.status})`);
  return data;
}

const TIME_SLOTS = [
  "9:00 am",
  "9:15 am",
  "9:30 am",
  "9:45 am",
  "10:00 am",
  "10:15 am",
  "10:30 am",
  "11:00 am",
  "12:45 pm",
  "3:00 pm",
  "4:30 pm",
  "5:30 pm",
];

const ROLES = [
  "Business owner",
  "Startup founder",
  "NRI",
  "Salaried Individual",
  "Other",
];

const pad = (n) => String(n).padStart(2, "0");
const toYMD = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

function LeftSummary({ selectedDate, selectedSlot, step }) {
  const formattedDate = selectedDate
    ? new Date(`${selectedDate}T00:00:00`).toLocaleDateString("en-IN", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : null;

  return (
    <div className="p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-slate-200 bg-white flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-3 pb-5 border-b border-slate-100">
          <div className="w-10 h-10 rounded-lg bg-[#0b2545] text-[#d9a043] font-extrabold flex items-center justify-center text-sm">
            CA
          </div>
          <div>
            <p className="text-sm font-extrabold text-[#0b2545] tracking-tight">
              CA VIJAY R SINGH &amp; CO.
            </p>
            <p className="text-[11px] uppercase tracking-wider text-slate-500">
              Chartered Accountants
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3.5">
          <img
            src={caImg}
            alt="CA Vijay R Singh"
            className="w-14 h-14 rounded-full object-cover object-top border-2 border-[#d9a043]/60"
          />
          <div>
            <p className="text-xs font-semibold text-slate-500">
              CA Vijay R Singh
            </p>
            <h1 className="text-xl font-extrabold text-[#0b2545]">
              15 Minute Meeting
            </h1>
          </div>
        </div>

        <div className="mt-5 space-y-2.5 text-sm text-slate-600">
          <div className="flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-[#0b2545]" />
            <span>15 min</span>
          </div>
          {step >= 2 && formattedDate && selectedSlot && (
            <div className="flex items-start gap-2.5 text-[#0b2545] font-semibold">
              <CalendarIcon className="w-4 h-4 text-[#d9a043] mt-0.5 shrink-0" />
              <span>
                {selectedSlot}, {formattedDate}
              </span>
            </div>
          )}
          <div className="flex items-center gap-2.5">
            <Globe className="w-4 h-4 text-[#0b2545]" />
            <span>India Standard Time</span>
          </div>
        </div>

        <div className="mt-6 text-xs text-slate-600 space-y-1.5">
          <p className="font-semibold text-[#0b2545]">
            Quick 15-minute session for:
          </p>
          <ul className="list-disc pl-4 space-y-1">
            <li>Accounting, tax, or compliance queries</li>
            <li>Business setup in India</li>
            <li>Tax saving or finance assistance</li>
            <li>Investor or NRI services</li>
            <li>Clarifying services of Vijay R Singh &amp; Co.</li>
          </ul>
        </div>
      </div>

      <div className="mt-8 pt-4 border-t border-slate-100 flex gap-4 text-xs text-slate-400">
        <span>Manage cookies</span>
        <span>Privacy Policy</span>
      </div>
    </div>
  );
}

export default function Appointment() {
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);

  const [step, setStep] = useState(1); // 1: Date & Time, 2: Details, 3: Confirmed
  const [currentMonth, setCurrentMonth] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1)
  );
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [bookedSlots, setBookedSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    meetingMode: "Google Meet",
    role: "Business owner",
    helpWith: "",
    deadlineDate: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  useEffect(() => {
    if (!selectedDate) return;
    let active = true;
    setLoadingSlots(true);
    fetch(`${API_URL}/api/appointments/booked-slots?date=${encodeURIComponent(selectedDate)}`)
      .then(readApiJson)
      .then((d) => {
        if (active) {
          setBookedSlots(d.bookedSlots || []);
          setError("");
        }
      })
      .catch((err) => {
        if (active) {
          setBookedSlots([]);
          setError(err instanceof TypeError
            ? `Appointment server se connect nahi ho raha (${API_URL}). Backend start karke dobara try karein.`
            : err.message);
        }
      })
      .finally(() => {
        if (active) setLoadingSlots(false);
      });
    return () => {
      active = false;
    };
  }, [selectedDate]);

  const calendarCells = useMemo(() => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7; // Mon=0
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const cells = [];
    for (let i = 0; i < firstWeekday; i++) cells.push(null);
    for (let day = 1; day <= daysInMonth; day++) {
      const dateObj = new Date(year, month, day);
      cells.push({
        day,
        ymd: toYMD(dateObj),
        isPast: dateObj < today,
        isSunday: dateObj.getDay() === 0,
      });
    }
    return cells;
  }, [currentMonth, today]);

  const handleSchedule = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/api/appointments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          date: selectedDate,
          timeSlot: selectedSlot,
        }),
      });
      const data = await readApiJson(res);
      setConfirmedBooking(data.appointment);
      setStep(3);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (step === 3 && confirmedBooking) {
    const prettyDate = new Date(`${confirmedBooking.date}T00:00:00`).toLocaleDateString(
      "en-IN",
      { weekday: "long", month: "long", day: "numeric", year: "numeric" }
    );
    return (
      <div className="min-h-screen bg-slate-100 py-10 px-4 flex items-center justify-center">
        <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-slate-200 p-8 text-center">
          <img
            src={caImg}
            alt="CA Vijay R Singh"
            className="w-16 h-16 rounded-full object-cover object-top mx-auto border-2 border-[#0b2545]"
          />
          <div className="mt-4 inline-flex items-center gap-2 text-emerald-700 font-bold text-lg">
            <CheckCircle2 className="w-5 h-5" />
            You are scheduled!
          </div>
          <p className="text-sm text-slate-500 mt-1">
            A confirmation has been recorded for{" "}
            <span className="font-semibold text-slate-700">
              {confirmedBooking.email}
            </span>
            .
          </p>

          <div className="mt-6 max-w-md mx-auto text-left border border-slate-200 rounded-xl p-5 space-y-2.5 text-sm">
            <p className="font-extrabold text-[#0b2545] text-base">
              15 Minute Meeting
            </p>
            <p className="text-slate-700">
              <strong>Host:</strong> CA Vijay R Singh
            </p>
            <p className="text-slate-700">
              <strong>When:</strong> {confirmedBooking.timeSlot}, {prettyDate}
            </p>
            <p className="text-slate-700">
              <strong>Mode:</strong> {confirmedBooking.meetingMode}
            </p>
            <p className="text-slate-700">
              <strong>Timezone:</strong> India Standard Time
            </p>
          </div>

          <button
            onClick={() => {
              setStep(1);
              setSelectedSlot("");
              setConfirmedBooking(null);
            }}
            className="mt-7 bg-[#0b2545] hover:bg-[#133561] text-white text-sm font-semibold px-6 py-2.5 rounded-lg cursor-pointer"
          >
            Book Another Appointment
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 py-8 px-4 flex items-center justify-center">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <LeftSummary
            selectedDate={selectedDate}
            selectedSlot={selectedSlot}
            step={step}
          />
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8">
          {step === 1 ? (
            <>
              <h2 className="text-xl font-extrabold text-[#0b2545] mb-5">
                Select a Date &amp; Time
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Calendar */}
                <div className="md:col-span-7">
                  <div className="flex items-center justify-between mb-4">
                    <button
                      type="button"
                      onClick={() =>
                        setCurrentMonth(
                          new Date(
                            currentMonth.getFullYear(),
                            currentMonth.getMonth() - 1,
                            1
                          )
                        )
                      }
                      className="px-2.5 py-1 rounded hover:bg-slate-100 text-[#0b2545] font-bold cursor-pointer"
                    >
                      &lt;
                    </button>
                    <span className="text-sm font-bold text-[#0b2545]">
                      {currentMonth.toLocaleDateString("en-IN", {
                        month: "long",
                        year: "numeric",
                      })}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setCurrentMonth(
                          new Date(
                            currentMonth.getFullYear(),
                            currentMonth.getMonth() + 1,
                            1
                          )
                        )
                      }
                      className="px-2.5 py-1 rounded hover:bg-slate-100 text-[#0b2545] font-bold cursor-pointer"
                    >
                      &gt;
                    </button>
                  </div>

                  <div className="grid grid-cols-7 text-center text-[11px] font-semibold text-slate-400 mb-2">
                    {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
                      (d) => (
                        <div key={d}>{d}</div>
                      )
                    )}
                  </div>

                  <div className="grid grid-cols-7 gap-1.5 text-center text-sm">
                    {calendarCells.map((cell, i) => {
                      if (!cell) return <div key={`e-${i}`} />;
                      const disabled = cell.isPast || cell.isSunday;
                      const active = selectedDate === cell.ymd;
                      return (
                        <button
                          key={cell.ymd}
                          type="button"
                          disabled={disabled}
                          onClick={() => {
                            setSelectedDate(cell.ymd);
                            setSelectedSlot("");
                          }}
                          className={`h-10 w-10 mx-auto rounded-full font-semibold transition-colors ${
                            disabled
                              ? "text-slate-300 cursor-not-allowed"
                              : active
                              ? "bg-[#0b2545] text-white cursor-pointer"
                              : "bg-blue-50/70 text-[#0b2545] hover:bg-blue-100 cursor-pointer"
                          }`}
                        >
                          {cell.day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time Slots */}
                <div className="md:col-span-5">
                  {!selectedDate ? (
                    <div className="h-full flex items-center justify-center text-xs text-slate-400 border border-dashed border-slate-200 rounded-xl p-4 text-center">
                      Choose a date to view available slots
                    </div>
                  ) : (
                    <div>
                      <p className="text-xs font-bold text-[#0b2545] mb-3">
                        {new Date(`${selectedDate}T00:00:00`).toLocaleDateString(
                          "en-IN",
                          { weekday: "long", month: "short", day: "numeric" }
                        )}
                      </p>

                      {loadingSlots ? (
                        <p className="text-xs text-slate-500">
                          Checking slots...
                        </p>
                      ) : (
                        <div className="max-h-72 overflow-y-auto pr-1 space-y-2">
                          {TIME_SLOTS.map((slot) => {
                            const isBooked = bookedSlots.includes(slot);
                            const isPicked = selectedSlot === slot;
                            return (
                              <div key={slot} className="flex gap-1.5">
                                <button
                                  type="button"
                                  disabled={isBooked}
                                  onClick={() => setSelectedSlot(slot)}
                                  className={`flex-1 py-2.5 rounded-lg text-xs font-bold border transition-all ${
                                    isBooked
                                      ? "bg-slate-100 text-slate-400 border-slate-200 line-through cursor-not-allowed"
                                      : isPicked
                                      ? "bg-slate-600 text-white border-slate-600 cursor-pointer"
                                      : "bg-white text-[#0b2545] border-[#0b2545]/40 hover:border-[#0b2545] cursor-pointer"
                                  }`}
                                >
                                  {slot}
                                </button>
                                {isPicked && (
                                  <button
                                    type="button"
                                    onClick={() => setStep(2)}
                                    className="px-4 py-2.5 rounded-lg bg-[#0b2545] hover:bg-[#133561] text-white text-xs font-bold cursor-pointer"
                                  >
                                    Next
                                  </button>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </>
          ) : (
            <form onSubmit={handleSchedule} className="space-y-4">
              <div className="flex items-center gap-3 mb-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="p-2 rounded-full border border-slate-200 hover:bg-slate-50 text-[#0b2545] cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <h2 className="text-xl font-extrabold text-[#0b2545]">
                  Enter Details
                </h2>
              </div>

              {error && (
                <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-xs">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Name *
                </label>
                <input
                  required
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Email *
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Phone (optional)
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    placeholder="+91..."
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Vijay R Singh &amp; Co. *
                </label>
                <div className="flex flex-wrap gap-3">
                  {[
                    { label: "Google Meet", icon: Video },
                    { label: "Phone call", icon: Phone },
                  ].map(({ label, icon: Icon }) => (
                    <label
                      key={label}
                      className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs font-semibold cursor-pointer ${
                        form.meetingMode === label
                          ? "border-[#0b2545] bg-blue-50 text-[#0b2545]"
                          : "border-slate-200 text-slate-600"
                      }`}
                    >
                      <input
                        type="radio"
                        name="meetingMode"
                        checked={form.meetingMode === label}
                        onChange={() =>
                          setForm({ ...form, meetingMode: label })
                        }
                        className="sr-only"
                      />
                      <Icon className="w-4 h-4" />
                      {label}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  What best describes you?
                </label>
                <div className="space-y-1.5">
                  {ROLES.map((r) => (
                    <label
                      key={r}
                      className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="role"
                        checked={form.role === r}
                        onChange={() => setForm({ ...form, role: r })}
                      />
                      {r}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  What do you need help with?
                </label>
                <input
                  type="text"
                  value={form.helpWith}
                  onChange={(e) =>
                    setForm({ ...form, helpWith: e.target.value })
                  }
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Any deadline or notice date?
                </label>
                <input
                  type="text"
                  value={form.deadlineDate}
                  onChange={(e) =>
                    setForm({ ...form, deadlineDate: e.target.value })
                  }
                  placeholder="e.g. 31 Dec 2026"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="bg-[#0b2545] hover:bg-[#133561] disabled:opacity-60 text-white font-bold text-sm px-6 py-3 rounded-full cursor-pointer"
              >
                {submitting ? "Scheduling..." : "Schedule Event"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
