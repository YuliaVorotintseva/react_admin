import { type AuthProvider } from "react-admin";
import axios from "axios";

import { REQUEST_URL } from "../shared/config/env";
import { LocalStorageService } from "../shared/services/LocalStorageService";

type LoginProps = {
  username: string;
  password: string;
};

type CheckErrorProps = {
  status: number;
};

export const authProvider: AuthProvider = {
  login: async ({ username, password }: LoginProps) => {
    try {
      const response = await axios.post(`${REQUEST_URL}/auth/admin/sign-in`, {
        email: username,
        password,
      });

      if (response.status < 200 || response.status >= 300) {
        throw new Error(response.statusText);
      }

      LocalStorageService.setToken(response.data);
      LocalStorageService.setEmail(username);
    } catch (error: unknown) {
      console.log(error);
    }
  },

  logout: async () => {
    LocalStorageService.removeToken();
    return Promise.resolve();
  },

  checkAuth: async () =>
    LocalStorageService.getToken() && LocalStorageService.getEmail()
      ? Promise.resolve()
      : Promise.reject(),

  checkError: async ({ status }: CheckErrorProps) => {
    if (status === 401 || status === 403) {
      LocalStorageService.removeToken();
      return Promise.reject();
    }

    return Promise.resolve();
  },
};
