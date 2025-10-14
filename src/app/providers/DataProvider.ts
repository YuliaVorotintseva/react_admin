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

import { ENV } from "../../shared/config/env";
import { getHeaders } from "../../shared/api/getHeaders";
import { getRequestBody } from "./getRequestBody";
import { getQuery } from "../../shared/utils/getQuery";
import { getIdsByRoleNames } from "../../shared/utils/getIdsByRoleNames";

export const dataProvider: DataProvider = {
  getList: async (resource: string, params: GetListParams) =>
    await fetchUtils
      .fetchJson(`${ENV.apiUrl}/${resource}?${getQuery(resource, params)}`, {
        headers: new Headers(getHeaders()),
      })
      .then(({ json }) => ({
        data: json.data,
        total: json.meta.total,
      })),

  getOne: async (resource: string, params: GetOneParams) =>
    await fetchUtils
      .fetchJson(`${ENV.apiUrl}/${resource}/${params.id}`, {
        headers: new Headers(getHeaders()),
      })
      .then(({ json }) => ({ data: json })),

  getMany: async (resource: string, params: GetManyParams) => {
    const ids = await getIdsByRoleNames(resource, params);
    const responses = await Promise.all(
      ids.map((id) =>
        fetchUtils.fetchJson(`${ENV.apiUrl}/${resource}/${id}`, {
          headers: new Headers(getHeaders()),
        }),
      ),
    );

    return {
      data: responses.map(({ json }) => json),
    };
  },

  getManyReference: async (resource: string, params: GetManyReferenceParams) =>
    await fetchUtils
      .fetchJson(`${ENV.apiUrl}/${resource}?${getQuery(resource, params)}`, {
        headers: new Headers(getHeaders()),
      })
      .then(({ json }) => ({
        data: json.data,
        total: json.meta.total,
      })),

  create: async (resource: string, params: CreateParams) =>
    await fetchUtils
      .fetchJson(`${ENV.apiUrl}/${resource}`, {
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
      .fetchJson(`${ENV.apiUrl}/${resource}/${params.id}`, {
        method: "PATCH",
        body: getRequestBody(resource, params),
        headers: new Headers(getHeaders()),
      })
      .then(({ json }) => ({ data: json })),

  updateMany: async (resource: string, params: UpdateManyParams) => {
    const responses = await Promise.all(
      params.ids.map((id) =>
        fetchUtils.fetchJson(`${ENV.apiUrl}/${resource}/${id}`, {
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
      .fetchJson(`${ENV.apiUrl}/${resource}/${params.id}`, {
        method: "DELETE",
        headers: new Headers(getHeaders()),
      })
      .then(({ json }) => ({ data: json })),

  deleteMany: async (resource: string, params: DeleteManyParams) => {
    const responses = await Promise.all(
      params.ids.map((id) =>
        fetchUtils.fetchJson(`${ENV.apiUrl}/${resource}/${id}`, {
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
