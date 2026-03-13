export const getToken = () => localStorage.getItem("token");

export const getUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

export const isAuthenticated = () => {
  return !!localStorage.getItem("name");
};

export const logoutUser = () => {
  localStorage.removeItem("name");
  localStorage.removeItem("id");
  localStorage.removeItem("role");
  localStorage.removeItem("email");
  localStorage.removeItem("mobile");
  localStorage.removeItem("createdOn");
  localStorage.removeItem("lastLogin");
  localStorage.removeItem("token");
  localStorage.removeItem("user");
};