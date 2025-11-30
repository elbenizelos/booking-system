// frontend/src/context/AppDataContext.tsx
import { createContext, useContext, useState } from "react";

/* ============================================================
   TYPES
============================================================ */

export type Booking = {
  id: number;
  client: string;
  service: string;
  staff: string;
  date: string;
  time: string;
};

export type Payment = {
  id: number;
  client: string;
  service: string;
  amount: number;
  method: string;
  status: string;
  date: string;
};

export type ServiceType = {
  id: number;
  name: string;
  price: number;
  duration: number;
};

export type StaffType = {
  id: number;
  name: string;
  role: string;
};

export type ClientType = {
  id: number;
  name: string;
  phone?: string;
  email?: string;
  notes?: string;
};

export type SettingsType = {
  businessName: string;
  currency: string;
  ownerName: string;
  email: string;
  language: string;
  theme: "light" | "dark";
};

/* ============================================================
   CONTEXT SHAPE
============================================================ */

type AppDataContextType = {
  bookings: Booking[];
  setBookings: React.Dispatch<React.SetStateAction<Booking[]>>;

  payments: Payment[];
  setPayments: React.Dispatch<React.SetStateAction<Payment[]>>;

  services: ServiceType[];
  setServices: React.Dispatch<React.SetStateAction<ServiceType[]>>;

  staff: StaffType[];
  setStaff: React.Dispatch<React.SetStateAction<StaffType[]>>;

  clients: ClientType[];
  setClients: React.Dispatch<React.SetStateAction<ClientType[]>>;

  settings: SettingsType;
  setSettings: React.Dispatch<React.SetStateAction<SettingsType>>;
};

const AppDataContext = createContext<AppDataContextType | null>(null);

/* ============================================================
   PROVIDER
============================================================ */

export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [services, setServices] = useState<ServiceType[]>([]);
  const [staff, setStaff] = useState<StaffType[]>([]);
  const [clients, setClients] = useState<ClientType[]>([]);
  const [settings, setSettings] = useState<SettingsType>({
    businessName: "",
    currency: "€",
    ownerName: "",
    email: "",
    language: "English",
    theme: "dark",
  });

  return (
    <AppDataContext.Provider
      value={{
        bookings,
        setBookings,
        payments,
        setPayments,
        services,
        setServices,
        staff,
        setStaff,
        clients,
        setClients,
        settings,
        setSettings,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

/* ============================================================
   CUSTOM HOOK
============================================================ */

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error("useAppData must be used inside AppDataProvider");
  return ctx;
}
