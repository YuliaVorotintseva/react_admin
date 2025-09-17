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

import { REQUEST_URL } from "../shared/config/env";

const dataProvider: DataProvider = {
  getList: async (resource: string, params: GetListParams) => {
    const page = params.pagination?.page || 1;
    const perPage = params.pagination?.perPage || 10;

    const query = {
      sort: JSON.stringify([params.sort?.field, params.sort?.order]),
      range: JSON.stringify([(page - 1) * perPage, page * perPage - 1]),
      filter: JSON.stringify(params.filter),
    };

    const url = `${REQUEST_URL}/${resource}?${JSON.stringify(query)}`;

    return await fetchUtils.fetchJson(url).then(({ headers, json }) => ({
      data: json,
      total: parseInt(
        headers.get("Content-Range")?.split("/").pop() || "0",
        10,
      ),
    }));
  },

  getOne: async (resource: string, params: GetOneParams) => {
    const url = `${REQUEST_URL}/${resource}/${params.id}`;

    return await fetchUtils.fetchJson(url).then(({ json }) => ({ data: json }));
  },

  getMany: async (resource: string, params: GetManyParams) => {
    const query = {
      filter: JSON.stringify({ id: params.ids }),
    };

    const url = `${REQUEST_URL}/${resource}?${JSON.stringify(query)}`;

    return await fetchUtils.fetchJson(url).then(({ json }) => ({ data: json }));
  },

  getManyReference: async (
    resource: string,
    params: GetManyReferenceParams,
  ) => {
    const { page, perPage } = params.pagination;

    const query = {
      sort: JSON.stringify([params.sort?.field, params.sort?.order]),
      range: JSON.stringify([(page - 1) * perPage, page * perPage - 1]),
      filter: JSON.stringify({
        ...params.filter,
        [params.target]: params.id,
      }),
    };

    const url = `${REQUEST_URL}/${resource}?${JSON.stringify(query)}`;

    return await fetchUtils.fetchJson(url).then(({ headers, json }) => ({
      data: json,
      total: parseInt(
        headers.get("Content-Range")?.split("/").pop() || "0",
        10,
      ),
    }));
  },

  create: async (resource: string, params: CreateParams) =>
    await fetchUtils
      .fetchJson(`${REQUEST_URL}/${resource}`, {
        method: "POST",
        body: JSON.stringify(params.data),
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
        method: "PUT",
        body: JSON.stringify(params.data),
      })
      .then(({ json }) => ({ data: json })),

  updateMany: async (resource: string, params: UpdateManyParams) => {
    const query = {
      filter: JSON.stringify({ id: params.ids }),
    };

    const url = `${REQUEST_URL}/${resource}?${JSON.stringify(query)}`;

    return await fetchUtils
      .fetchJson(url, {
        method: "PUT",
        body: JSON.stringify(params.data),
      })
      .then(({ json }) => ({ data: json }));
  },

  delete: async (resource: string, params: DeleteParams) =>
    await fetchUtils
      .fetchJson(`${REQUEST_URL}/${resource}/${params.id}`, {
        method: "DELETE",
      })
      .then(({ json }) => ({ data: json })),

  deleteMany: async (resource: string, params: DeleteManyParams) => {
    const query = {
      filter: JSON.stringify({ id: params.ids }),
    };

    const url = `${REQUEST_URL}/${resource}?${JSON.stringify(query)}`;

    return await fetchUtils
      .fetchJson(url, {
        method: "PUT",
        body: JSON.stringify(params.ids),
      })
      .then(({ json }) => ({ data: json }));
  },
};

export default dataProvider;
