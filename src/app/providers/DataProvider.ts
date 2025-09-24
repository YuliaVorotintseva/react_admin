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
import { getRequestBody } from "./getRequestBody";

export const dataProvider: DataProvider = {
  getList: async (resource: string, params: GetListParams) => {
    const query: Record<string, string> = {
      page: params.pagination?.page.toString() || "1",
      limit: params.pagination?.perPage.toString() || "20",
      order: params.sort?.order || "ASC",
    };

    if (params.filter) {
      Object.keys(params.filter).forEach((key) => {
        const value = params.filter[key];
        if (value !== undefined && value !== null && value !== "") {
          query[key] = String(value);
        }
      });
    }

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
    const responses = await Promise.all(
      params.ids.map((id) =>
        fetchUtils.fetchJson(`${REQUEST_URL}/${resource}/${id}`, {
          headers: new Headers(getHeaders()),
        }),
      ),
    );

    return {
      data: responses.map(({ json }) => json),
    };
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
        data: json.data,
        total: json.meta.total,
      }));
  },

  create: async (resource: string, params: CreateParams) =>
    await fetchUtils
      .fetchJson(`${REQUEST_URL}/${resource}`, {
        method: "POST",
        body: getRequestBody(resource, params),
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
        body: getRequestBody(resource, params),
        headers: new Headers(getHeaders()),
      })
      .then(({ json }) => ({ data: json })),

  updateMany: async (resource: string, params: UpdateManyParams) => {
    const responses = await Promise.all(
      params.ids.map((id) =>
        fetchUtils.fetchJson(`${REQUEST_URL}/${resource}/${id}`, {
          method: "PATCH",
          body: JSON.stringify(params.data),
          headers: new Headers(getHeaders()),
        }),
      ),
    );

    return {
      data: responses.map(({ json }) => json.data),
    };
  },

  delete: async (resource: string, params: DeleteParams) =>
    await fetchUtils
      .fetchJson(`${REQUEST_URL}/${resource}/${params.id}`, {
        method: "DELETE",
        headers: new Headers(getHeaders()),
      })
      .then(({ json }) => ({ data: json })),

  deleteMany: async (resource: string, params: DeleteManyParams) => {
    const responses = await Promise.all(
      params.ids.map((id) =>
        fetchUtils.fetchJson(`${REQUEST_URL}/${resource}/${id}`, {
          method: "DELETE",
          headers: new Headers(getHeaders()),
        }),
      ),
    );

    return {
      data: responses.map(({ json }) => json.data),
    };
  },
};
