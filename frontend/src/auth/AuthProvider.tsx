import { createContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import { getMe, loginUser, logoutUser } from "../api/auth";

type User = {
  id: string;
  email: string;
  role: "Admin" | "Manager";
};

type AuthContextType = {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
};

export const AuthContext = createContext<AuthContextType>({
  user: null,
  login: async () => {},
  logout: async () => {},
  loading: true
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
   const [loading, setLoading] = useState(true); 

  const fetchUser = async () => {
    try {
      const data = await getMe();
      setUser(data);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false); // Done loading either way
    }
  };

  useEffect(() => {
    fetchUser(); // fetch user on app load
  }, []);

  const login = async (email: string, password: string) => {
    await loginUser(email, password);
    await fetchUser();
  };

  const logout = async () => {
    await logoutUser();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
