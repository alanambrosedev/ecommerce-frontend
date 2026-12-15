import { createContext, useState } from "react";
import { removeStorage, safeGetJson, safeSetJson } from "../../utils/storage";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => safeGetJson("userInfo"));

  const login = (user) => {
    safeSetJson("userInfo", user);
    setUser(user);
  };

  const logout = () => {
    removeStorage("userInfo");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
