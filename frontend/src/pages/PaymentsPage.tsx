import { useState, useMemo } from "react";
import Layout from "../components/Layout";
import ConfirmModal from "../components/ConfirmModal";
import {
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiCreditCard,
  FiSearch,
  FiCheckCircle,
  FiClock,
  FiRefreshCcw,
} from "react-icons/fi";

type Payment = {
  id: number;
  client: string;
  service: string;
  amount: number;
  method: string;
  status: string;
  date: string;
};

export default function PaymentsPage() {
  /* ---------------------------------------------------------
      PAYMENT DATA
  --------------------------------------------------------- */
  const [payments, setPayments] = useState<Payment[]>([
    {
      id: 1,
      client: "John Doe",
      service: "Haircut",
      amount: 15,
      method: "Cash",
      status: "Paid",
      date: "2025-01-01",
    },
    {
      id: 2,
      client: "Chris M",
      service: "Fade + Beard",
      amount: 20,
      method: "Card",
      status: "Paid",
      date: "2025-01-02",
    },
    {
      id: 3,
      client: "Maria K",
      service: "Kids Cut",
      amount: 12,
      method: "Revolut",
      status: "Pending",
      date: "2025-01-03",
    },
  ]);

  /* ---------------------------------------------------------
      FILTER STATES
  --------------------------------------------------------- */
  const [search, setSearch] = useState("");
  const [methodFilter, setMethodFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");

  const methods = ["All", "Cash", "Card", "Revolut"];
  const statusList = ["All", "Paid", "Pending", "Refunded"];

  /* ---------------------------------------------------------
      MODALS + FORM
  --------------------------------------------------------- */
  const [showAdd, setShowAdd] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<Payment | null>(null);

  const [client, setClient] = useState("");
  const [service, setService] = useState("");
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("Cash");
  const [status, setStatus] = useState("Paid");
  const [date, setDate] = useState("");

  const [editing, setEditing] = useState<Payment | null>(null);

  /* ---------------------------------------------------------
      FILTERED RESULTS
  --------------------------------------------------------- */
  const filtered = useMemo(() => {
    return payments.filter((p) => {
      if (search && !p.client.toLowerCase().includes(search.toLowerCase()))
        return false;

      if (methodFilter !== "All" && p.method !== methodFilter) return false;
      if (statusFilter !== "All" && p.status !== statusFilter) return false;

      if (dateFrom && p.date < dateFrom) return false;
      if (dateTo && p.date > dateTo) return false;

      return true;
    });
  }, [payments, search, methodFilter, statusFilter, dateFrom, dateTo]);

  /* ---------------------------------------------------------
      ADD PAYMENT
  --------------------------------------------------------- */
  function addPayment() {
    if (!client || !service || !amount || !date) return;

    const newPayment: Payment = {
      id: Date.now(),
      client,
      service,
      amount: Number(amount),
      method,
      status,
      date,
    };

    setPayments([...payments, newPayment]);
    resetForm();
  }

  /* ---------------------------------------------------------
      EDIT PAYMENT
  --------------------------------------------------------- */
  function startEdit(p: Payment) {
    setEditing(p);

    setClient(p.client);
    setService(p.service);
    setAmount(String(p.amount));
    setMethod(p.method);
    setStatus(p.status);
    setDate(p.date);

    setShowEdit(true);
  }

  function saveEdit() {
    if (!editing) return;

    const updated = payments.map((p) =>
      p.id === editing.id
        ? { ...p, client, service, amount: Number(amount), method, status, date }
        : p
    );

    setPayments(updated);
    resetForm();
  }

  /* ---------------------------------------------------------
      DELETE PAYMENT
  --------------------------------------------------------- */
  function deletePayment(id: number) {
    setPayments(payments.filter((p) => p.id !== id));
  }

  /* ---------------------------------------------------------
      RESET FORM
  --------------------------------------------------------- */
  function resetForm() {
    setClient("");
    setService("");
    setAmount("");
    setMethod("Cash");
    setStatus("Paid");
    setDate("");

    setShowAdd(false);
    setShowEdit(false);
    setEditing(null);
  }

  /* ---------------------------------------------------------
      TOTAL
  --------------------------------------------------------- */
  const totalPaid = payments
    .filter((p) => p.status === "Paid")
    .reduce((sum, p) => sum + p.amount, 0);

  /* ---------------------------------------------------------
      STATUS BADGE
  --------------------------------------------------------- */
  function StatusBadge({ status }: { status: string }) {
    if (status === "Paid")
      return (
        <span className="text-green-400 flex items-center gap-1">
          <FiCheckCircle /> Paid
        </span>
      );

    if (status === "Pending")
      return (
        <span className="text-yellow-400 flex items-center gap-1 animate-pulse">
          <FiClock /> Pending
        </span>
      );

    return (
      <span className="text-red-400 flex items-center gap-1">
        <FiRefreshCcw /> Refunded
      </span>
    );
  }

  /* ---------------------------------------------------------
      UI
  --------------------------------------------------------- */
  return (
    <Layout>
      {/* HEADER */}
      <div className="flex items-center justify-between mb-10">
        <h1 className="text-4xl font-bold">Payments</h1>

        <button
          onClick={() => setShowAdd(true)}
          className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 py-2 px-4 rounded-xl shadow-lg transition"
        >
          <FiPlus /> Add Payment
        </button>
      </div>

      {/* FILTERS */}
      <div className="mb-8 bg-white/10 border border-white/10 p-6 rounded-2xl backdrop-blur-xl flex flex-wrap gap-4">
        <div className="flex items-center gap-2 bg-black/20 px-3 py-2 rounded-xl">
          <FiSearch />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search client"
            className="bg-transparent outline-none text-white"
          />
        </div>

        <select
          value={methodFilter}
          onChange={(e) => setMethodFilter(e.target.value)}
          className="bg-black/20 px-3 py-2 rounded-xl outline-none"
        >
          {methods.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-black/20 px-3 py-2 rounded-xl outline-none"
        >
          {statusList.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>

        <input
          type="date"
          value={dateFrom}
          onChange={(e) => setDateFrom(e.target.value)}
          className="bg-black/20 px-3 py-2 rounded-xl outline-none"
        />

        <input
          type="date"
          value={dateTo}
          onChange={(e) => setDateTo(e.target.value)}
          className="bg-black/20 px-3 py-2 rounded-xl outline-none"
        />
      </div>

      {/* TOTAL CARD */}
      <div className="bg-white/10 p-6 rounded-2xl border border-white/10 shadow-xl mb-10 hover:scale-[1.01] transition">
        <h2 className="text-xl font-semibold">Total Revenue</h2>
        <p className="text-4xl font-bold mt-2">€{totalPaid}</p>
      </div>

      {/* PAYMENT CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="bg-white/10 p-6 rounded-2xl border border-white/10 shadow-xl hover:scale-[1.03] transition-transform duration-300"
          >
            <h2 className="text-2xl font-semibold">{p.client}</h2>
            <p className="text-gray-300 mt-2">{p.service}</p>
            <p className="text-gray-400">€{p.amount}</p>

            <p className="text-sm mt-2 flex items-center gap-2">
              <FiCreditCard /> {p.method}
            </p>

            <p className="text-sm mt-2">
              <StatusBadge status={p.status} />
            </p>

            <p className="text-gray-500 text-sm mt-2">{p.date}</p>

            <div className="flex items-center gap-5 mt-5">
              <button
                className="text-yellow-300 hover:text-yellow-400 transition"
                onClick={() => startEdit(p)}
              >
                <FiEdit2 size={22} />
              </button>

              <button
                className="text-red-400 hover:text-red-500 transition"
                onClick={() => setConfirmDelete(p)}
              >
                <FiTrash2 size={22} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* DELETE CONFIRM MODAL */}
      {confirmDelete && (
        <ConfirmModal
          title="Delete Payment?"
          message={`Are you sure you want to delete payment by ${confirmDelete.client}?`}
          confirmText="Delete"
          onCancel={() => setConfirmDelete(null)}
          onConfirm={() => {
            deletePayment(confirmDelete.id);
            setConfirmDelete(null);
          }}
        />
      )}
    </Layout>
  );
}
