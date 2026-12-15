import { createContext, useState } from "react";
import { safeGetJson } from "../../utils/storage";

export const AdminAuthContext = createContext();

export const AdminAuthProvider = ({ children }) => {
  const adminInfo = localStorage.getItem("adminInfo");
  const [user, setUser] = useState(() => safeGetJson("adminInfo"));

  const login = (user) => {
    localStorage.setItem("adminInfo", JSON.stringify(user));
    setUser(user);
  };

  const logout = () => {
    localStorage.removeItem("adminInfo");
    setUser(null);
  };

  return (
    <AdminAuthContext.Provider
      value={{
        user,
        login,
        logout,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};
