import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

type User = {
  username: string;
};

type AuthContextType = {
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  /* -----------------------------------------
     Load user from localStorage on refresh
  ----------------------------------------- */
  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);

  /* -----------------------------------------
     LOGIN FUNCTION
     Returns TRUE/FALSE
  ----------------------------------------- */
  async function login(username: string, password: string): Promise<boolean> {
    // For now: simple mock login (replace later with backend)
    if (username === "admin" && password === "1234") {
      const userObj = { username };
      setUser(userObj);
      localStorage.setItem("user", JSON.stringify(userObj));
      return true;
    }

    return false;
  }

  /* -----------------------------------------
     LOGOUT
  ----------------------------------------- */
  function logout() {
    setUser(null);
    localStorage.removeItem("user");
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

/* -----------------------------------------
   HOOK
----------------------------------------- */
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside <AuthProvider>");
  return ctx;
}
