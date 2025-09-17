import { LocalStorageService } from "../services/LocalStorageService";

export const getHeaders = (contentType: string = "application/json") => {
  const token = LocalStorageService.getToken();

  const headers: Record<string, string> = {
    "Content-Type": contentType,
    Accept: "application/json",
  };

  if (token != null) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  return headers;
};
