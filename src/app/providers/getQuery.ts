import type { GetListParams } from "react-admin";

import { ROUTES } from "../../shared/config/routes";

export const getQuery = (resource: string, params: GetListParams) => {
  const query: Record<string, string> = {
    page: params.pagination?.page.toString() || "1",
    limit: params.pagination?.perPage.toString() || "20",
    order: params.sort?.order || "ASC",
  };

  if (resource === ROUTES.USERS && params.filter.length > 0) {
    Object.keys(params.filter).forEach((key) => {
      const value = params.filter[key];
      query[key] = String(value);
    });
  }

  return new URLSearchParams(query);
};
