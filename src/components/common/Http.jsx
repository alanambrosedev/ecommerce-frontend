export const apiUrl = import.meta.env.VITE_API_URL;
export const adminToken = () => {
  const adminInfo = JSON.parse(localStorage.getItem("adminInfo"));
  return adminInfo ? adminInfo.token : "";
};
export const userToken = () => {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));
  return userInfo ? userInfo.token : "";
};

export const STRIPE_PUBLIC_KEY = import.meta.env.VITE_STRIPE_PUBLIC_KEY;
