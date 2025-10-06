import { type AuthProvider } from "react-admin";
import axios from "axios";

import {
  LocalStorageService,
  LocalStorageServiceKeys,
} from "../../shared/services/LocalStorageService";
import { getHeaders } from "../../shared/api/getHeaders";
import { REQUEST_URL } from "../../shared/config/env";
import { ROUTES } from "../../shared/config/routes";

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
      const response = await axios.post(
        `${REQUEST_URL}/${ROUTES.AUTH}`,
        {
          email: username,
          password,
        },
        { headers: getHeaders() },
      );

      if (response.status < 200 || response.status >= 300) {
        throw new Error(response.statusText);
      }

      LocalStorageService.set(
        LocalStorageServiceKeys.ACCESS_TOKEN,
        response.data[LocalStorageServiceKeys.ACCESS_TOKEN],
      );
      LocalStorageService.set(LocalStorageServiceKeys.EMAIL, username);
    } catch (error: unknown) {
      console.log(error);
      throw error;
    }
  },

  logout: async () => {
    LocalStorageService.remove(LocalStorageServiceKeys.ACCESS_TOKEN);
    return Promise.resolve();
  },

  checkAuth: async () =>
    LocalStorageService.get(LocalStorageServiceKeys.ACCESS_TOKEN) &&
    LocalStorageService.get(LocalStorageServiceKeys.EMAIL)
      ? Promise.resolve()
      : Promise.reject(),

  checkError: async ({ status }: CheckErrorProps) => {
    if (status === 401 || status === 403) {
      LocalStorageService.remove(LocalStorageServiceKeys.ACCESS_TOKEN);
      LocalStorageService.remove(LocalStorageServiceKeys.EMAIL);
      return Promise.reject();
    }

    return Promise.resolve();
  },
};
