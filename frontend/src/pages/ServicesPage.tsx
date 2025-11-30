import { useState } from "react";
import { FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import Layout from "../components/Layout";
import { useAppData } from "../context/AppDataContext";

type Service = {
  id: number;
  name: string;
  price: number;
  duration: number;
};

export default function ServicesPage() {
  // ✅ Get global services
  const { services, setServices } = useAppData();

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const [serviceName, setServiceName] = useState("");
  const [servicePrice, setServicePrice] = useState("");
  const [serviceDuration, setServiceDuration] = useState("");

  const [editingService, setEditingService] = useState<Service | null>(null);

  /* ---------------------- ADD SERVICE ---------------------- */
  function addService() {
    if (!serviceName || !servicePrice || !serviceDuration) return;

    const newService: Service = {
      id: Date.now(),
      name: serviceName,
      price: Number(servicePrice),
      duration: Number(serviceDuration),
    };

    setServices([...services, newService]);
    setShowAddModal(false);

    setServiceName("");
    setServicePrice("");
    setServiceDuration("");
  }

  /* ---------------------- DELETE ---------------------- */
  function deleteService(id: number) {
    setServices(services.filter((s) => s.id !== id));
  }

  /* ---------------------- EDIT ---------------------- */
  function startEditing(service: Service) {
    setEditingService(service);
    setServiceName(service.name);
    setServicePrice(String(service.price));
    setServiceDuration(String(service.duration));
    setShowEditModal(true);
  }

  function saveEdit() {
    if (!editingService) return;

    const updated = services.map((s) =>
      s.id === editingService.id
        ? {
            ...s,
            name: serviceName,
            price: Number(servicePrice),
            duration: Number(serviceDuration),
          }
        : s
    );

    setServices(updated);
    setShowEditModal(false);
    setEditingService(null);

    setServiceName("");
    setServicePrice("");
    setServiceDuration("");
  }

  return (
    <Layout>
      {/* HEADER */}
      <div className="flex items-center justify-between mb-10">
        <h1 className="text-4xl font-bold">Services</h1>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 py-2 px-4 rounded-xl shadow-lg transition"
        >
          <FiPlus /> Add Service
        </button>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {services.map((s) => (
          <div
            key={s.id}
            className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-xl hover:scale-[1.02] transition"
          >
            <h2 className="text-2xl font-semibold">{s.name}</h2>
            <p className="text-gray-300 mt-2">€{s.price}</p>
            <p className="text-gray-400">{s.duration} min</p>

            <div className="flex items-center gap-5 mt-5">
              <button
                className="text-yellow-300 hover:text-yellow-400 transition"
                onClick={() => startEditing(s)}
              >
                <FiEdit2 size={22} />
              </button>

              <button
                onClick={() => deleteService(s.id)}
                className="text-red-400 hover:text-red-500 transition"
              >
                <FiTrash2 size={22} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* ADD MODAL */}
      {showAddModal && (
        <Modal title="Add New Service" onClose={() => setShowAddModal(false)}>
          <ServiceForm
            serviceName={serviceName}
            servicePrice={servicePrice}
            serviceDuration={serviceDuration}
            setServiceName={setServiceName}
            setServicePrice={setServicePrice}
            setServiceDuration={setServiceDuration}
            onSave={addService}
            saveText="Add Service"
          />
        </Modal>
      )}

      {/* EDIT MODAL */}
      {showEditModal && (
        <Modal title="Edit Service" onClose={() => setShowEditModal(false)}>
          <ServiceForm
            serviceName={serviceName}
            servicePrice={servicePrice}
            serviceDuration={serviceDuration}
            setServiceName={setServiceName}
            setServicePrice={setServicePrice}
            setServiceDuration={setServiceDuration}
            onSave={saveEdit}
            saveText="Save Changes"
          />
        </Modal>
      )}
    </Layout>
  );
}

/* ---------------- MODAL ---------------- */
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

/* ---------------- FORM ---------------- */
function ServiceForm({
  serviceName,
  servicePrice,
  serviceDuration,
  setServiceName,
  setServicePrice,
  setServiceDuration,
  onSave,
  saveText,
}: any) {
  return (
    <>
      <label className="text-gray-300 mb-1 block">Service Name</label>
      <input
        placeholder="e.g. Haircut"
        value={serviceName}
        onChange={(e) => setServiceName(e.target.value)}
        className="w-full p-4 mb-4 bg-white/10 text-white rounded-xl outline-none"
      />

      <label className="text-gray-300 mb-1 block">Price (€)</label>
      <input
        type="number"
        placeholder="20"
        value={servicePrice}
        onChange={(e) => setServicePrice(e.target.value)}
        className="w-full p-4 mb-4 bg-white/10 text-white rounded-xl outline-none"
      />

      <label className="text-gray-300 mb-1 block">Duration (minutes)</label>
      <input
        type="number"
        placeholder="45"
        value={serviceDuration}
        onChange={(e) => setServiceDuration(e.target.value)}
        className="w-full p-4 mb-6 bg-white/10 text-white rounded-xl outline-none"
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
