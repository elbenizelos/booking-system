import { useState } from "react";
import Layout from "../components/Layout";
import {
  FiUser,
  FiGlobe,
  FiSun,
  FiMoon,
  FiClock,
  FiSave,
} from "react-icons/fi";
import { useAppData } from "../context/AppDataContext";

export default function SettingsPage() {
  const { settings, setSettings } = useAppData();

  // Local editable state
  const [businessName, setBusinessName] = useState(settings.businessName);
  const [ownerName, setOwnerName] = useState(settings.ownerName);
  const [email, setEmail] = useState(settings.email);

  const [currency, setCurrency] = useState(settings.currency);
  const [language, setLanguage] = useState(settings.language);

  const [theme, setTheme] = useState<"light" | "dark">(settings.theme);

  const [saving, setSaving] = useState(false);

  function saveAll() {
    setSaving(true);

    setSettings({
      businessName,
      ownerName,
      email,
      currency,
      language,
      theme,
    });

    setTimeout(() => setSaving(false), 700);
  }

  return (
    <Layout>
      <h1 className="text-4xl font-bold mb-10">Settings</h1>

      <div className="space-y-10">

        {/* PROFILE SECTION */}
        <Section title="Profile" icon={<FiUser />}>
          <Input label="Owner Name" value={ownerName} onChange={setOwnerName} />
          <Input label="Email" value={email} onChange={setEmail} />
        </Section>

        {/* BUSINESS INFO */}
        <Section title="Business Info" icon={<FiGlobe />}>
          <Input
            label="Business Name"
            value={businessName}
            onChange={setBusinessName}
          />
        </Section>

        {/* PREFERENCES */}
        <Section title="Preferences" icon={<FiSun />}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

            {/* CURRENCY */}
            <Select
              label="Currency"
              value={currency}
              onChange={setCurrency}
              options={["€ EUR", "$ USD", "£ GBP"]}
            />

            {/* LANGUAGE */}
            <Select
              label="Language"
              value={language}
              onChange={setLanguage}
              options={["English", "Greek", "Spanish"]}
            />

            {/* THEME */}
            <div>
              <label className="block text-gray-300 mb-1">Theme</label>
              <button
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                className="w-full bg-white/10 p-4 rounded-xl flex items-center justify-between"
              >
                <span>{theme === "light" ? "Light" : "Dark"} Mode</span>
                {theme === "light" ? <FiSun /> : <FiMoon />}
              </button>
            </div>
          </div>
        </Section>

        {/* WORKING HOURS PREVIEW */}
        <Section title="Working Hours" icon={<FiClock />}>
          <p className="text-gray-400">This will be editable in task #11.</p>
          <div className="bg-white/10 rounded-xl p-4 mt-3">
            <p className="text-gray-300">Mon – Fri: 08:00 - 20:00</p>
            <p className="text-gray-300">Sat: 09:00 - 18:00</p>
            <p className="text-gray-300">Sun: Closed</p>
          </div>
        </Section>

        {/* SAVE BUTTON */}
        <button
          onClick={saveAll}
          className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl text-lg transition"
        >
          <FiSave />
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </div>
    </Layout>
  );
}

/* ------------------------------------------------ */
/*                    COMPONENTS                     */
/* ------------------------------------------------ */

function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-white/10 p-6 rounded-2xl border border-white/10 shadow-xl">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-2xl">{icon}</span>
        <h2 className="text-2xl font-semibold">{title}</h2>
      </div>
      {children}
    </div>
  );
}

function Input({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="mb-4">
      <label className="block text-gray-300 mb-1">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-white/10 p-3 rounded-xl outline-none"
      />
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <div>
      <label className="block text-gray-300 mb-1">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-white/10 p-3 rounded-xl outline-none text-white"
      >
        {options.map((o) => (
          <option
            key={o}
            value={o}
            className="bg-black text-white"
          >
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
