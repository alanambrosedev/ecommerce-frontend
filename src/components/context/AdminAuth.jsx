import { createContext, useState } from "react";
import { removeStorage, safeGetJson, safeSetJson } from "../../utils/storage";

export const AdminAuthContext = createContext();

export const AdminAuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => safeGetJson("adminInfo"));

  const login = (user) => {
    safeSetJson("adminInfo", user);
    setUser(user);
  };

  const logout = () => {
    removeStorage("adminInfo");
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
