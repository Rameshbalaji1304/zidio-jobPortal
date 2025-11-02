import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);

  // Load admin data from localStorage when app starts
  useEffect(() => {
    const savedAdmin = localStorage.getItem("adminData");
    if (savedAdmin) {
      setAdmin(JSON.parse(savedAdmin));
    }
  }, []);

  // Login function — stores token and admin info
  const login = (data) => {
    localStorage.setItem("adminToken", data.token);
    localStorage.setItem("adminData", JSON.stringify(data));
    setAdmin(data);
  };

  // Logout function — clears everything
  const logout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminData");
    setAdmin(null);
    window.location.href = "/admin/login";
  };

  return (
    <AuthContext.Provider value={{ admin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};


export const useAuth = () => useContext(AuthContext);