import { safeGetJson } from "../../utils/storage";

export const apiUrl = import.meta.env.VITE_API_URL;
export const adminToken = () => {
  const adminInfo = safeGetJson("adminInfo");
  return adminInfo ? adminInfo.token : "";
};
export const userToken = () => {
  const userInfo = safeGetJson("userInfo");
  return userInfo ? userInfo.token : "";
};

export const STRIPE_PUBLIC_KEY = import.meta.env.VITE_STRIPE_PUBLIC_KEY;
