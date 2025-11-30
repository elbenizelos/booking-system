import { useState, useEffect, useMemo } from "react";
import api from "../api";
import Layout from "../components/Layout";
import { FiChevronLeft, FiChevronRight, FiPlus, FiUser } from "react-icons/fi";

/* -----------------------------------------------------
   BUSINESS ID (later dynamic per user)
----------------------------------------------------- */
const businessId = "REPLACE_WITH_YOUR_BUSINESS_ID";

/* -----------------------------------------------------
   TYPES
----------------------------------------------------- */
type BackendBooking = {
  id: string;
  clientName: string;
  clientPhone: string;
  date: string;
  service: { id: string; name: string };
  staff: { id: string; name: string };
};

type Booking = {
  id: string;
  clientName: string;
  service: string;
  staff: string;
  start: string;
  end: string;
  color: string;
  status: "Confirmed" | "Completed" | "Cancelled";
};

/* -----------------------------------------------------
   TIME CONSTANTS
----------------------------------------------------- */
const HOURS_START = 8;
const HOURS_END = 20;

/* -----------------------------------------------------
   MAIN COMPONENT
----------------------------------------------------- */
export default function BookingsPage() {
  const [weekStart, setWeekStart] = useState<Date>(getStartOfWeek(new Date()));

  /* BACKEND DATA */
  const [services, setServices] = useState<any[]>([]);
  const [staff, setStaff] = useState<any[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);

  /* FILTERS */
  const [staffFilter, setStaffFilter] = useState("All Staff");
  const [serviceFilter, setServiceFilter] = useState("All Services");
  const [statusFilter, setStatusFilter] = useState("All Status");

  /* FORM STATE */
  const [formClient, setFormClient] = useState("");
  const [formService, setFormService] = useState("");
  const [formStaff, setFormStaff] = useState("");
  const [formDayIndex, setFormDayIndex] = useState(0);
  const [formHour, setFormHour] = useState(10);
  const [formStatus, setFormStatus] =
    useState<"Confirmed" | "Completed" | "Cancelled">("Confirmed");

  /* MODAL STATE */
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null);

  /* -----------------------------------------------------
     LOAD DATA ON PAGE LOAD
  ----------------------------------------------------- */
  useEffect(() => {
    loadServices();
    loadStaff();
    loadBookings();
  }, []);

  /* -----------------------------------------------------
     LOAD SERVICES
  ----------------------------------------------------- */
  async function loadServices() {
    const { data } = await api.get(`/services/${businessId}`);
    setServices(data);
  }

  /* -----------------------------------------------------
     LOAD STAFF
  ----------------------------------------------------- */
  async function loadStaff() {
    const { data } = await api.get(`/staff/${businessId}`);
    setStaff(data);
  }

  /* -----------------------------------------------------
     LOAD BOOKINGS
  ----------------------------------------------------- */
  async function loadBookings() {
    const { data } = await api.get(`/bookings/${businessId}`);

    const formatted = data.map((b: BackendBooking) => ({
      id: b.id,
      clientName: b.clientName,
      service: b.service.name,
      staff: b.staff.name,
      start: b.date,
      end: b.date,
      color: pickColorForService(b.service.name),
      status: "Confirmed",
    }));

    setBookings(formatted);
  }

  /* -----------------------------------------------------
     HELPERS: ID FROM NAME
  ----------------------------------------------------- */
  function serviceIdFromName(name: string) {
    return services.find((s) => s.name === name)?.id || "";
  }

  function staffIdFromName(name: string) {
    return staff.find((s) => s.name === name)?.id || "";
  }

  /* -----------------------------------------------------
     ADD BOOKING
  ----------------------------------------------------- */
  async function handleAddBooking() {
    const dayDate = weekDays[formDayIndex];
    const start = toISOWithTime(dayDate, formHour);

    await api.post("/bookings", {
      clientName: formClient,
      clientPhone: "N/A",
      date: start,
      serviceId: serviceIdFromName(formService),
      staffId: staffIdFromName(formStaff),
      businessId,
    });

    setShowAddModal(false);
    loadBookings();
  }

  /* -----------------------------------------------------
     OPEN EDIT PANEL
  ----------------------------------------------------- */
  function startEdit(b: Booking) {
    setEditingBooking(b);
    const start = new Date(b.start);
    const dayIndex = weekDays.findIndex((d) => isSameDay(d, start));

    setFormClient(b.clientName);
    setFormService(b.service);
    setFormStaff(b.staff);
    setFormDayIndex(dayIndex >= 0 ? dayIndex : 0);
    setFormHour(start.getHours());
    setFormStatus(b.status);

    setShowEditModal(true);
  }

  /* -----------------------------------------------------
     SAVE EDIT
  ----------------------------------------------------- */
  async function handleSaveEdit() {
    if (!editingBooking) return;

    const dayDate = weekDays[formDayIndex];
    const start = toISOWithTime(dayDate, formHour);

    await api.put(`/bookings/${editingBooking.id}`, {
      clientName: formClient,
      clientPhone: "N/A",
      date: start,
      serviceId: serviceIdFromName(formService),
      staffId: staffIdFromName(formStaff),
    });

    setShowEditModal(false);
    setEditingBooking(null);
    loadBookings();
  }

  /* -----------------------------------------------------
     DELETE BOOKING
  ----------------------------------------------------- */
  async function handleDeleteEditing() {
    if (!editingBooking) return;
    await api.delete(`/bookings/${editingBooking.id}`);
    setShowEditModal(false);
    setEditingBooking(null);
    loadBookings();
  }

  /* -----------------------------------------------------
     WEEK CALCULATIONS
  ----------------------------------------------------- */
  const weekDays = useMemo(
    () => Array.from({ length: 7 }, (_, i) => addDays(weekStart, i)),
    [weekStart]
  );

  const hours = useMemo(
    () =>
      Array.from({ length: HOURS_END - HOURS_START }, (_, i) => HOURS_START + i),
    []
  );

  const filteredBookings = bookings.filter((b) => {
    if (staffFilter !== "All Staff" && b.staff !== staffFilter) return false;
    if (serviceFilter !== "All Services" && b.service !== serviceFilter)
      return false;
    if (statusFilter !== "All Status" && b.status !== statusFilter) return false;
    return true;
  });

  /* -----------------------------------------------------
     UI RENDER
  ----------------------------------------------------- */
  return (
    <Layout>
      {/* --- HEADER --- */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Bookings</h1>

        <div className="flex gap-3">
          <button
            onClick={() => setWeekStart(addDays(weekStart, -7))}
            className="p-2 bg-white/10 rounded-full"
          >
            <FiChevronLeft />
          </button>

          <button
            onClick={() => setWeekStart(addDays(weekStart, 7))}
            className="p-2 bg-white/10 rounded-full"
          >
            <FiChevronRight />
          </button>
        </div>
      </div>

      {/* --- FILTERS --- */}
      <div className="flex gap-3 mb-6">
        <select
          value={staffFilter}
          onChange={(e) => setStaffFilter(e.target.value)}
          className="bg-white/10 px-3 py-2 rounded-xl"
        >
          <option>All Staff</option>
          {staff.map((s) => (
            <option key={s.id}>{s.name}</option>
          ))}
        </select>

        <select
          value={serviceFilter}
          onChange={(e) => setServiceFilter(e.target.value)}
          className="bg-white/10 px-3 py-2 rounded-xl"
        >
          <option>All Services</option>
          {services.map((s) => (
            <option key={s.id}>{s.name}</option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-white/10 px-3 py-2 rounded-xl"
        >
          <option>All Status</option>
          <option>Confirmed</option>
          <option>Completed</option>
          <option>Cancelled</option>
        </select>
      </div>

      {/* --- WEEK GRID --- */}
      <div className="overflow-auto rounded-xl border border-white/10">
        <div
          className="grid min-w-[900px]"
          style={{ gridTemplateColumns: "80px repeat(7,1fr)" }}
        >
          {/* Day headers */}
          <div></div>
{weekDays.map((d: Date, i: number) => (
            <div key={i} className="px-3 py-2 border-l border-b border-white/10">
              <div>{weekdayShort(d)}</div>
              <div className="text-xs opacity-60">{d.getDate()}</div>
            </div>
          ))}

          {/* Hours & cells */}
          {hours.map((hour) => (
            <TimeRow
              key={hour}
              hour={hour}
              weekDays={weekDays}
              bookings={filteredBookings}
              onBookingClick={startEdit}
            />
          ))}
        </div>
      </div>

      {/* Add Booking Button */}
      <button
        onClick={() => setShowAddModal(true)}
        className="fixed bottom-6 right-6 bg-purple-600 text-white px-6 py-3 rounded-full flex items-center gap-2 shadow-lg"
      >
        <FiPlus /> Add Booking
      </button>

      {/* ADD BOOKING MODAL */}
      {showAddModal && (
        <BookingFormModal
          title="Add Booking"
          submitLabel="Save Booking"
          onClose={() => setShowAddModal(false)}
          onSubmit={handleAddBooking}
          client={formClient}
          setClient={setFormClient}
          service={formService}
          setService={setFormService}
          staff={formStaff}
          setStaff={setFormStaff}
          dayIndex={formDayIndex}
          setDayIndex={setFormDayIndex}
          hour={formHour}
          setHour={setFormHour}
          status={formStatus}
          setStatus={setFormStatus}
          weekDays={weekDays}
          hours={hours}
        />
      )}

      {/* EDIT BOOKING */}
      {showEditModal && editingBooking && (
        <BookingFormModal
          title={`Edit Booking – ${editingBooking.clientName}`}
          submitLabel="Save Changes"
          onClose={() => {
            setShowEditModal(false);
            setEditingBooking(null);
          }}
          onSubmit={handleSaveEdit}
          client={formClient}
          setClient={setFormClient}
          service={formService}
          setService={setFormService}
          staff={formStaff}
          setStaff={setFormStaff}
          dayIndex={formDayIndex}
          setDayIndex={setFormDayIndex}
          hour={formHour}
          setHour={setFormHour}
          status={formStatus}
          setStatus={setFormStatus}
          weekDays={weekDays}
          hours={hours}
          onDelete={handleDeleteEditing}
        />
      )}
    </Layout>
  );
}

/* -----------------------------------------------------
   BOOKING FORM MODAL (unchanged from your UI)
----------------------------------------------------- */
function BookingFormModal({
  title,
  submitLabel,
  onClose,
  onSubmit,
  client,
  setClient,
  service,
  setService,
  staff,
  setStaff,
  dayIndex,
  setDayIndex,
  hour,
  setHour,
  status,
  setStatus,
  weekDays,
  hours,
  onDelete,
}: any) {
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-gray-900 p-8 rounded-2xl w-full max-w-md border border-white/10">
        <h2 className="text-2xl font-semibold mb-6">{title}</h2>

        {/* Client */}
        <label className="block mb-1 text-gray-300">Client Name</label>
        <div className="flex items-center bg-white/10 rounded-xl px-3 mb-4">
          <FiUser className="mr-2 opacity-60" />
          <input
            value={client}
            onChange={(e) => setClient(e.target.value)}
            className="bg-transparent w-full py-3 outline-none"
            placeholder="John Doe"
          />
        </div>

        {/* Service */}
        <label className="block mb-1 text-gray-300">Service</label>
        <input
          value={service}
          onChange={(e) => setService(e.target.value)}
          placeholder="Choose service"
          className="w-full mb-4 bg-white/10 text-white rounded-xl px-3 py-3"
        />

        {/* Staff */}
        <label className="block mb-1 text-gray-300">Staff</label>
        <input
          value={staff}
          onChange={(e) => setStaff(e.target.value)}
          placeholder="Choose staff"
          className="w-full mb-4 bg-white/10 text-white rounded-xl px-3 py-3"
        />

        {/* Day + Time */}
        <div className="flex gap-3 mb-6">
          <div className="flex-1">
            <label className="block mb-1 text-gray-300">Day</label>
            <select
              value={dayIndex}
              onChange={(e) => setDayIndex(Number(e.target.value))}
              className="w-full bg-white/10 px-3 py-3 rounded-xl"
            >
{weekDays.map((d: Date, i: number) => (
                <option key={i} value={i}>
                  {weekdayShort(d)} {d.getDate()}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1">
            <label className="block mb-1 text-gray-300">Time</label>
            <select
              value={hour}
              onChange={(e) => setHour(Number(e.target.value))}
              className="w-full bg-white/10 px-3 py-3 rounded-xl"
            >
{hours.map((h: number) => (
                <option key={h} value={h}>
                  {h.toString().padStart(2, "0")}:00
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Status */}
        <label className="block mb-1 text-gray-300">Status</label>
        <select
          value={status}
          onChange={(e) =>
            setStatus(e.target.value as "Confirmed" | "Completed" | "Cancelled")
          }
          className="w-full mb-6 bg-white/10 px-3 py-3 rounded-xl"
        >
          <option>Confirmed</option>
          <option>Completed</option>
          <option>Cancelled</option>
        </select>

        {/* Buttons */}
        <button
          onClick={onSubmit}
          className="w-full py-3 bg-purple-600 hover:bg-purple-700 rounded-xl mb-3"
        >
          {submitLabel}
        </button>

        {onDelete && (
          <button
            onClick={onDelete}
            className="w-full py-3 bg-red-600/80 hover:bg-red-600 rounded-xl mb-3"
          >
            Delete Booking
          </button>
        )}

        <button
          onClick={onClose}
          className="w-full py-3 bg-gray-700 hover:bg-gray-800 rounded-xl"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

/* -----------------------------------------------------
   TIMETABLE CELL RENDERER
----------------------------------------------------- */
function TimeRow({ hour, weekDays, bookings, onBookingClick }: any) {
  return (
    <>
      <div className="px-2 py-3 text-sm text-gray-400 border-b border-white/10">
        {hour.toString().padStart(2, "0")}:00
      </div>

      {weekDays.map((day: Date, idx: number) => {
        const slotBookings = bookings.filter((b: Booking) => {
          const start = new Date(b.start);
          return isSameDay(day, start) && start.getHours() === hour;
        });

        return (
          <div
            key={idx}
            className="border-b border-l border-white/10 min-h-[60px] relative"
          >
            {slotBookings.map((b: Booking) => (

              <div
                key={b.id}
                onClick={() => onBookingClick(b)}
                className="absolute inset-1 bg-purple-500/70 rounded-xl p-2 text-xs cursor-pointer hover:scale-105 transition"
              >
                <div className="font-semibold truncate">
                  {b.service} • {b.clientName}
                </div>
                <div className="opacity-70 text-[10px]">
                  {b.staff} • {formatTime(b.start)}
                </div>
              </div>
            ))}
          </div>
        );
      })}
    </>
  );
}

/* -----------------------------------------------------
   SMALL HELPERS
----------------------------------------------------- */
function getStartOfWeek(date: Date) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = (day === 0 ? -6 : 1) - day;
  d.setDate(d.getDate() + diff);
  d.setHours(0, 0, 0, 0);
  return d;
}

function addDays(date: Date, days: number) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function weekdayShort(date: Date) {
  return date.toLocaleDateString(undefined, { weekday: "short" });
}

function toISOWithTime(date: Date, hour: number) {
  const d = new Date(date);
  d.setHours(hour, 0, 0, 0);
  return d.toISOString();
}

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleTimeString(undefined, {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function pickColorForService(name: string) {
  const s = name.toLowerCase();
  if (s.includes("fade")) return "#22c55e";
  if (s.includes("beard")) return "#f97316";
  if (s.includes("kids")) return "#3b82f6";
  return "#a855f7";
}
