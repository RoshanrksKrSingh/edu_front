export const setToken = (t) => localStorage.setItem("edu_token", t);
export const getToken = () => localStorage.getItem("edu_token");
export const clearAuth = () => {
  localStorage.removeItem("edu_token");
  localStorage.removeItem("edu_user");
};
