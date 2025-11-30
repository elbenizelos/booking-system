import { useState, useMemo } from "react";
import Layout from "../components/Layout";
import { FiPlus, FiEdit2, FiTrash2, FiPhone, FiMail, FiUser } from "react-icons/fi";

type Client = {
  id: number;
  name: string;
  phone: string;
  email: string;
  notes: string;
  tag: "VIP" | "Regular" | "New";
};

const TAGS: Array<Client["tag"]> = ["VIP", "Regular", "New"];

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>([
    {
      id: 1,
      name: "John Doe",
      phone: "+30 690 000 0000",
      email: "john@example.com",
      notes: "Likes skin fade, prefers afternoon.",
      tag: "VIP",
    },
    {
      id: 2,
      name: "Maria K",
      phone: "+30 690 111 1111",
      email: "maria@example.com",
      notes: "Kids haircut appointments.",
      tag: "Regular",
    },
  ]);

  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [showEdit, setShowEdit] = useState(false);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [tag, setTag] = useState<Client["tag"]>("Regular");

  const [editing, setEditing] = useState<Client | null>(null);

  /* ---------------- FILTERED CLIENTS ---------------- */
  const filteredClients = useMemo(() => {
    if (!search.trim()) return clients;
    const s = search.toLowerCase();
    return clients.filter(
      (c) =>
        c.name.toLowerCase().includes(s) ||
        c.phone.toLowerCase().includes(s) ||
        c.email.toLowerCase().includes(s)
    );
  }, [clients, search]);

  /* ---------------- ADD CLIENT ---------------- */
  function addClient() {
    if (!name || !phone) return;

    const newClient: Client = {
      id: Date.now(),
      name,
      phone,
      email,
      notes,
      tag,
    };

    setClients([...clients, newClient]);
    resetForm();
  }

  /* ---------------- DELETE ---------------- */
  function deleteClient(id: number) {
    setClients(clients.filter((c) => c.id !== id));
  }

  /* ---------------- START EDIT ---------------- */
  function startEdit(c: Client) {
    setEditing(c);
    setName(c.name);
    setPhone(c.phone);
    setEmail(c.email);
    setNotes(c.notes);
    setTag(c.tag);
    setShowEdit(true);
  }

  /* ---------------- SAVE EDIT ---------------- */
  function saveEdit() {
    if (!editing) return;

    const updated = clients.map((c) =>
      c.id === editing.id
        ? {
            ...c,
            name,
            phone,
            email,
            notes,
            tag,
          }
        : c
    );

    setClients(updated);
    resetForm();
  }

  /* ---------------- RESET FORM ---------------- */
  function resetForm() {
    setShowAdd(false);
    setShowEdit(false);
    setEditing(null);

    setName("");
    setPhone("");
    setEmail("");
    setNotes("");
    setTag("Regular");
  }

  return (
    <Layout>
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-4xl font-bold">Clients</h1>
          <p className="text-gray-400 mt-1">
            Manage your regulars, VIPs, and new clients.
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-3">
          <input
            placeholder="Search by name, phone, email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-white/10 text-white px-4 py-2 rounded-xl outline-none border border-white/10"
          />
          <button
            onClick={() => setShowAdd(true)}
            className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 py-2 px-4 rounded-xl shadow-lg transition"
          >
            <FiPlus /> Add Client
          </button>
        </div>
      </div>

      {/* CLIENTS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {filteredClients.map((c) => (
          <div
            key={c.id}
            className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-xl hover:scale-[1.02] transition"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <FiUser className="text-purple-400" />
                <h2 className="text-2xl font-semibold">{c.name}</h2>
              </div>

              <span
                className={`text-xs px-2 py-1 rounded-full border 
                  ${
                    c.tag === "VIP"
                      ? "border-yellow-300 text-yellow-300"
                      : c.tag === "New"
                      ? "border-blue-300 text-blue-300"
                      : "border-gray-300 text-gray-300"
                  }`}
              >
                {c.tag}
              </span>
            </div>

            {/* Contact */}
            <p className="text-sm flex items-center gap-2 text-gray-300">
              <FiPhone /> {c.phone || "No phone"}
            </p>
            <p className="text-sm flex items-center gap-2 text-gray-400">
              <FiMail /> {c.email || "No email"}
            </p>

            {/* Notes */}
            {c.notes && (
              <p className="text-gray-400 text-sm mt-3 line-clamp-3">
                {c.notes}
              </p>
            )}

            {/* Actions */}
            <div className="flex items-center gap-5 mt-5">
              <button
                className="text-yellow-300 hover:text-yellow-400 transition"
                onClick={() => startEdit(c)}
              >
                <FiEdit2 size={22} />
              </button>

              <button
                className="text-red-400 hover:text-red-500 transition"
                onClick={() => deleteClient(c.id)}
              >
                <FiTrash2 size={22} />
              </button>
            </div>
          </div>
        ))}

        {filteredClients.length === 0 && (
          <p className="text-gray-400 col-span-full">
            No clients found. Try changing your search or add a new client.
          </p>
        )}
      </div>

      {/* ADD MODAL */}
      {showAdd && (
        <Modal title="Add Client" onClose={resetForm}>
          <ClientForm
            name={name}
            phone={phone}
            email={email}
            notes={notes}
            tag={tag}
            setName={setName}
            setPhone={setPhone}
            setEmail={setEmail}
            setNotes={setNotes}
            setTag={setTag}
            onSave={addClient}
            saveText="Add Client"
          />
        </Modal>
      )}

      {/* EDIT MODAL */}
      {showEdit && (
        <Modal title="Edit Client" onClose={resetForm}>
          <ClientForm
            name={name}
            phone={phone}
            email={email}
            notes={notes}
            tag={tag}
            setName={setName}
            setPhone={setPhone}
            setEmail={setEmail}
            setNotes={setNotes}
            setTag={setTag}
            onSave={saveEdit}
            saveText="Save Changes"
          />
        </Modal>
      )}
    </Layout>
  );
}

/* ------------------------ MODAL ------------------------ */
function Modal({
  children,
  title,
  onClose,
}: {
  children: React.ReactNode;
  title: string;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-gray-900 p-8 rounded-2xl w-full max-w-md border border-white/10 shadow-xl">
        <h2 className="text-2xl font-semibold mb-6">{title}</h2>
        {children}
        <button
          className="mt-6 py-2 px-4 bg-gray-600 hover:bg-gray-700 w-full rounded-xl transition"
          onClick={onClose}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

/* ------------------------ FORM ------------------------ */
function ClientForm({
  name,
  phone,
  email,
  notes,
  tag,
  setName,
  setPhone,
  setEmail,
  setNotes,
  setTag,
  onSave,
  saveText,
}: any) {
  return (
    <>
      {/* Name */}
      <label className="text-gray-300 mb-1 block">Name</label>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Client name"
        className="w-full p-4 mb-4 bg-white/10 text-white rounded-xl outline-none focus:ring-2 focus:ring-purple-500"
      />

      {/* Phone */}
      <label className="text-gray-300 mb-1 block">Phone</label>
      <input
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="+30 ..."
        className="w-full p-4 mb-4 bg-white/10 text-white rounded-xl outline-none focus:ring-2 focus:ring-purple-500"
      />

      {/* Email */}
      <label className="text-gray-300 mb-1 block">Email</label>
      <input
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="email@example.com"
        className="w-full p-4 mb-4 bg-white/10 text-white rounded-xl outline-none focus:ring-2 focus:ring-purple-500"
      />

      {/* Tag */}
      <label className="text-gray-300 mb-1 block">Tag</label>
      <select
        value={tag}
        onChange={(e) => setTag(e.target.value)}
        className="w-full p-3 mb-4 bg-white/10 text-white rounded-xl outline-none"
      >
        {TAGS.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>

      {/* Notes */}
      <label className="text-gray-300 mb-1 block">Notes</label>
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Preferences, notes, etc."
        className="w-full p-4 mb-6 bg-white/10 text-white rounded-xl outline-none min-h-[90px] focus:ring-2 focus:ring-purple-500"
      />

      <button
        className="py-3 px-4 bg-purple-600 hover:bg-purple-700 rounded-xl w-full transition"
        onClick={onSave}
      >
        {saveText}
      </button>
    </>
  );
}
