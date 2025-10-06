export const LocalStorageServiceKeys = {
  ACCESS_TOKEN: "accessToken",
  EMAIL: "email",
};

export type LocalStorageServiceKeysType =
  (typeof LocalStorageServiceKeys)[keyof typeof LocalStorageServiceKeys];

export const LocalStorageService = {
  set: (key: LocalStorageServiceKeysType, value: string) =>
    localStorage.setItem(key, value),
  get: (key: LocalStorageServiceKeysType) => localStorage.getItem(key),
  remove: (key: LocalStorageServiceKeysType) => localStorage.removeItem(key),
};
