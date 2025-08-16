export const getUser = () => {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
};

export const isLoggedIn = () => {
  return !!getUser();
};

export const isAdmin = () => {
  const user = getUser();
  return user?.role === "admin";
};

export const isAgent = () => {
  const user = getUser();
  return user?.role === "agent";
};

export const logout = () => {
  localStorage.removeItem("user");
  window.location.href = "/login";
};

