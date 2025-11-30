import { useState } from "react";
import Layout from "../components/Layout";
import { FiPlus, FiEdit2, FiTrash2, FiUser } from "react-icons/fi";

const SPECIALTY_OPTIONS = [
  "Fade",
  "Beard",
  "Kids Cut",
  "Line Up",
  "Coloring",
  "Styling",
];

type WeeklySchedule = {
  Monday: string;
  Tuesday: string;
  Wednesday: string;
  Thursday: string;
  Friday: string;
  Saturday: string;
  Sunday: string;
};

type Staff = {
  id: number;
  name: string;
  avatar: string | null;
  specialties: string[];
  schedule: WeeklySchedule;
  active: boolean;
};

export default function StaffPage() {
  const [staffList, setStaffList] = useState<Staff[]>([
    {
      id: 1,
      name: "Nick",
      avatar: null,
      specialties: ["Fade", "Beard"],
      schedule: {
        Monday: "09:00 - 17:00",
        Tuesday: "09:00 - 17:00",
        Wednesday: "OFF",
        Thursday: "09:00 - 17:00",
        Friday: "09:00 - 17:00",
        Saturday: "10:00 - 15:00",
        Sunday: "OFF",
      },
      active: true,
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingStaff, setEditingStaff] = useState<Staff | null>(null);

  const [name, setName] = useState("");
  const [avatar, setAvatar] = useState<string | null>(null);
  const [specialties, setSpecialties] = useState<string[]>([]);
  const [schedule, setSchedule] = useState<WeeklySchedule>({
    Monday: "",
    Tuesday: "",
    Wednesday: "",
    Thursday: "",
    Friday: "",
    Saturday: "",
    Sunday: "",
  });
  const [active, setActive] = useState(true);

  /* ---------------------- IMAGE UPLOAD ---------------------- */
  function handleAvatarUpload(e: any) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => setAvatar(reader.result as string);
    reader.readAsDataURL(file);
  }

  /* ---------------------- SAVE STAFF ---------------------- */
  function saveStaff() {
    if (!name) return;

    if (editingStaff) {
      const updated = staffList.map((s) =>
        s.id === editingStaff.id
          ? { ...s, name, avatar, specialties, schedule, active }
          : s
      );
      setStaffList(updated);
    } else {
      const newStaff: Staff = {
        id: Date.now(),
        name,
        avatar,
        specialties,
        schedule,
        active,
      };
      setStaffList([...staffList, newStaff]);
    }

    closeModal();
  }

  /* ---------------------- MODAL CONTROLS ---------------------- */
  function openAddModal() {
    setEditingStaff(null);
    setName("");
    setAvatar(null);
    setSpecialties([]);
    setSchedule({
      Monday: "",
      Tuesday: "",
      Wednesday: "",
      Thursday: "",
      Friday: "",
      Saturday: "",
      Sunday: "",
    });
    setActive(true);
    setShowModal(true);
  }

  function openEditModal(staff: Staff) {
    setEditingStaff(staff);
    setName(staff.name);
    setAvatar(staff.avatar);
    setSpecialties(staff.specialties);
    setSchedule(staff.schedule);
    setActive(staff.active);
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
  }

  /* ---------------------- DELETE STAFF ---------------------- */
  function deleteStaff(id: number) {
    setStaffList(staffList.filter((s) => s.id !== id));
  }

  /* ---------------------- HANDLE SPECIALTY CHECKBOX ---------------------- */
  function toggleSpecialty(option: string) {
    if (specialties.includes(option)) {
      setSpecialties(specialties.filter((s) => s !== option));
    } else {
      setSpecialties([...specialties, option]);
    }
  }

  return (
    <Layout>
      {/* HEADER */}
      <div className="flex items-center justify-between mb-10">
        <h1 className="text-4xl font-bold">Staff</h1>

        <button
          onClick={openAddModal}
          className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 py-2 px-4 rounded-xl shadow-lg transition"
        >
          <FiPlus /> Add Staff
        </button>
      </div>

      {/* STAFF GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {staffList.map((s) => (
          <div
            key={s.id}
            className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/10 shadow-xl hover:scale-[1.02] transition"
          >
            <div className="flex items-center gap-4 mb-4">
              {s.avatar ? (
                <img
                  src={s.avatar}
                  className="w-14 h-14 rounded-full object-cover border border-white/20"
                />
              ) : (
                <div className="w-14 h-14 rounded-full bg-purple-500/30 flex items-center justify-center">
                  <FiUser size={26} />
                </div>
              )}

              <div>
                <h2 className="text-2xl font-semibold">{s.name}</h2>
                <p className="text-gray-300 text-sm">
                  {s.specialties.join(", ")}
                </p>
              </div>
            </div>

            {/* Schedule */}
            <p className="text-gray-400 mb-1 text-sm">
              Mon–Sun:{" "}
              <span className="text-gray-300">
                {Object.values(s.schedule).join(" | ")}
              </span>
            </p>

            {/* Active Status */}
            <p
              className={`mt-2 text-sm font-semibold ${
                s.active ? "text-green-400" : "text-red-400"
              }`}
            >
              {s.active ? "Active" : "Inactive"}
            </p>

            <div className="flex items-center gap-5 mt-5">
              <button
                className="text-yellow-300 hover:text-yellow-400 transition"
                onClick={() => openEditModal(s)}
              >
                <FiEdit2 size={22} />
              </button>

              <button
                onClick={() => deleteStaff(s.id)}
                className="text-red-400 hover:text-red-500 transition"
              >
                <FiTrash2 size={22} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* STAFF MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-gray-900 p-8 rounded-2xl w-full max-w-lg border border-white/10 shadow-xl">

            <h2 className="text-2xl font-semibold mb-6">
              {editingStaff ? "Edit Staff Member" : "Add Staff Member"}
            </h2>

            {/* Avatar Upload */}
            <label className="block text-gray-300 mb-2">Profile Photo</label>
            <input type="file" accept="image/*" onChange={handleAvatarUpload} />
            {avatar && (
              <img
                src={avatar}
                className="w-20 h-20 rounded-full mt-3 object-cover border border-white/20"
              />
            )}

            {/* Name */}
            <label className="text-gray-300 mt-6 mb-1 block">Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-4 mb-4 bg-white/10 text-white rounded-xl outline-none"
            />

            {/* Specialties */}
            <label className="text-gray-300 block mb-2">Specialties</label>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {SPECIALTY_OPTIONS.map((sp) => (
                <label key={sp} className="flex items-center gap-2 text-white">
                  <input
                    type="checkbox"
                    checked={specialties.includes(sp)}
                    onChange={() => toggleSpecialty(sp)}
                  />
                  {sp}
                </label>
              ))}
            </div>

            {/* Weekly Schedule */}
            <label className="text-gray-300 block mb-2">Weekly Schedule</label>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {Object.keys(schedule).map((day) => (
                <div key={day}>
                  <p className="text-gray-400 text-sm">{day}</p>
                  <input
                    value={schedule[day as keyof WeeklySchedule]}
                    onChange={(e) =>
                      setSchedule({
                        ...schedule,
                        [day]: e.target.value,
                      })
                    }
                    placeholder="09:00 - 17:00"
                    className="w-full p-2 bg-white/10 text-white rounded-lg mt-1 outline-none"
                  />
                </div>
              ))}
            </div>

            {/* Active toggle */}
            <label className="flex items-center gap-3 text-gray-300 mb-6">
              <input
                type="checkbox"
                checked={active}
                onChange={(e) => setActive(e.target.checked)}
              />
              Active
            </label>

            {/* Save button */}
            <button
              onClick={saveStaff}
              className="py-3 px-4 bg-purple-600 hover:bg-purple-700 rounded-xl w-full transition mb-4"
            >
              Save Staff
            </button>

            {/* Cancel */}
            <button
              className="py-3 px-4 bg-gray-700 hover:bg-gray-800 w-full rounded-xl transition"
              onClick={closeModal}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </Layout>
  );
}
