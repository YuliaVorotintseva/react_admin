export const LocalStorageService = {
  setToken: (token: string) => localStorage.setItem("accessToken", token),
  getToken: () => localStorage.getItem("accessToken"),
  removeToken: () => localStorage.removeItem("accessToken"),
};
