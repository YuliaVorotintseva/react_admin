import type { AuthProvider } from "react-admin";
import axios from "axios";

import { REQUEST_URL } from "../shared/config/env";
import { getHeaders } from "../shared/api/getHeaders";
import { LocalStorageService } from "../shared/services/LocalStorageService";

export const authProvider: AuthProvider = {
  login: async (params) => {
    try {
      const response = await axios.post(
        `${REQUEST_URL}auth/admin/sign-in`,
        {
          username: params.username,
          password: params.password,
        },
        { headers: getHeaders() },
      );

      if (response.status < 200 || response.status >= 300) {
        throw new Error(response.statusText);
      }

      LocalStorageService.setToken(response.data);
    } catch (error: unknown) {
      console.log(error);
    }
  },

  logout: () => {
    LocalStorageService.removeToken();
    return Promise.resolve();
  },

  checkAuth: () =>
    LocalStorageService.getToken() ? Promise.resolve() : Promise.reject(),

  checkError: (error: { status: number }) => {
    if (error.status === 401 || error.status === 403) {
      LocalStorageService.removeToken();
      return Promise.reject();
    }

    return Promise.resolve();
  },
};
