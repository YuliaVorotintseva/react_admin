import {
  fetchUtils,
  type CreateParams,
  type CreateResult,
  type DataProvider,
  type DeleteManyParams,
  type DeleteParams,
  type GetListParams,
  type GetManyParams,
  type GetManyReferenceParams,
  type GetOneParams,
  type UpdateManyParams,
  type UpdateParams,
} from "react-admin";

import { REQUEST_URL } from "../../shared/config/env";
import { getHeaders } from "../../shared/api/getHeaders";

export const dataProvider: DataProvider = {
  getList: async (resource: string, params: GetListParams) => {
    const query: Record<string, string> = {
      page: params.pagination?.page.toString() || "1",
      limit: params.pagination?.perPage.toString() || "20",
      order: params.sort?.order || "ASC",
    };

    return await fetchUtils
      .fetchJson(`${REQUEST_URL}/${resource}?${new URLSearchParams(query)}`, {
        headers: new Headers(getHeaders()),
      })
      .then(({ json }) => ({
        data: json.data,
        total: json.meta.total,
      }));
  },

  getOne: async (resource: string, params: GetOneParams) =>
    await fetchUtils
      .fetchJson(`${REQUEST_URL}/${resource}/${params.id}`, {
        headers: new Headers(getHeaders()),
      })
      .then(({ json }) => ({ data: json })),

  getMany: async (resource: string, params: GetManyParams) => {
    const query = {
      filter: JSON.stringify({ id: params.ids }),
    };

    return await fetchUtils
      .fetchJson(`${REQUEST_URL}/${resource}?${new URLSearchParams(query)}`, {
        headers: new Headers(getHeaders()),
      })
      .then(({ json }) => ({ data: json }));
  },

  getManyReference: async (
    resource: string,
    params: GetManyReferenceParams,
  ) => {
    const { page, perPage } = params.pagination;

    const query: Record<string, string> = {
      page: page.toString() || "1",
      limit: perPage.toString() || "20",
      order: params.sort?.order || "ASC",
    };

    return await fetchUtils
      .fetchJson(`${REQUEST_URL}/${resource}?${new URLSearchParams(query)}`, {
        headers: new Headers(getHeaders()),
      })
      .then(({ json }) => ({
        data: json,
        total: json.meta.total,
      }));
  },

  create: async (resource: string, params: CreateParams) =>
    await fetchUtils
      .fetchJson(`${REQUEST_URL}/${resource}`, {
        method: "POST",
        body: JSON.stringify(params.data),
        headers: new Headers(getHeaders()),
      })
      .then(
        ({ json }) =>
          ({
            data: { ...params.data, id: json.id },
          }) as CreateResult,
      ),

  update: async (resource: string, params: UpdateParams) =>
    await fetchUtils
      .fetchJson(`${REQUEST_URL}/${resource}/${params.id}`, {
        method: "PATCH",
        body: JSON.stringify({
          name: params.data.name,
          description: params.data.description,
        }),
        headers: new Headers(getHeaders()),
      })
      .then(({ json }) => ({ data: json })),

  updateMany: async (resource: string, params: UpdateManyParams) => {
    const query = {
      filter: JSON.stringify({ id: params.ids }),
    };

    return await fetchUtils
      .fetchJson(`${REQUEST_URL}/${resource}?${new URLSearchParams(query)}`, {
        method: "PUT",
        body: JSON.stringify(params.data),
        headers: new Headers(getHeaders()),
      })
      .then(({ json }) => ({ data: json }));
  },

  delete: async (resource: string, params: DeleteParams) =>
    await fetchUtils
      .fetchJson(`${REQUEST_URL}/${resource}/${params.id}`, {
        method: "DELETE",
        headers: new Headers(getHeaders()),
      })
      .then(({ json }) => ({ data: json })),

  deleteMany: async (resource: string, params: DeleteManyParams) => {
    const query = {
      filter: JSON.stringify({ id: params.ids }),
    };

    return await fetchUtils
      .fetchJson(`${REQUEST_URL}/${resource}?${new URLSearchParams(query)}`, {
        method: "DELETE",
        body: JSON.stringify(params.ids),
        headers: new Headers(getHeaders()),
      })
      .then(({ json }) => ({ data: json }));
  },
};
