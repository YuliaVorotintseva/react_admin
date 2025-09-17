export const LocalStorageService = {
  setToken: (token: string) => localStorage.setItem("accessToken", token),
  getToken: () => localStorage.getItem("accessToken"),
  removeToken: () => localStorage.removeItem("accessToken"),
  setEmail: (email: string) => localStorage.setItem("email", email),
  getEmail: () => localStorage.getItem("email"),
  removeEmail: () => localStorage.removeItem("email"),
};
