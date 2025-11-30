import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser) setUser(savedUser);
  }, []);

  const login = ({ email, password, role }) => {
    // Mock login
    const savedUsers = JSON.parse(localStorage.getItem("users")) || [];
    const found = savedUsers.find(
      (u) => u.email === email && u.password === password && u.role === role
    );
    if (!found) throw new Error("Invalid credentials");
    localStorage.setItem("user", JSON.stringify(found));
    setUser(found);
  };

  const register = ({ name, email, password, role }) => {
    const savedUsers = JSON.parse(localStorage.getItem("users")) || [];
    if (savedUsers.some((u) => u.email === email)) throw new Error("Email exists");
    const newUser = { name, email, password, role };
    savedUsers.push(newUser);
    localStorage.setItem("users", JSON.stringify(savedUsers));
    localStorage.setItem("user", JSON.stringify(newUser));
    setUser(newUser);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
