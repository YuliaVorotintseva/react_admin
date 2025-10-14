import {
  LocalStorageService,
  LocalStorageServiceKeys,
} from "../services/LocalStorageService";

export const getHeaders = (contentType: string = "application/json") => {
  const token = LocalStorageService.get(LocalStorageServiceKeys.ACCESS_TOKEN);

  const headers: Record<string, string> = {
    "Content-Type": contentType,
    Accept: "application/json",
  };

  if (token != null) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  return headers;
};
