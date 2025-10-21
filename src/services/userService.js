export const getProfile = async () => {
  const raw = localStorage.getItem("edu_user");
  if (!raw) return null;
  return JSON.parse(raw);
};
