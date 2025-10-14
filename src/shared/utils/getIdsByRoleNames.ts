import { fetchUtils, type GetManyParams } from "react-admin";

import { ENV } from "../config/env";
import { getHeaders } from "../api/getHeaders";
import type { RoleDto } from "../types/api/generated";

const isUUID = (str: string) =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(str);

export const getIdsByRoleNames = async (
  resource: string,
  params: GetManyParams,
) => {
  if (resource === "roles" && !isUUID(params.ids[0])) {
    const rolesResponse = await fetchUtils.fetchJson(
      `${ENV.apiUrl}/${resource}`,
      {
        headers: new Headers(getHeaders()),
      },
    );

    const roles = rolesResponse.json;

    const roleNameToIdMap = new Map<string, string>();
    (roles.data as RoleDto[]).forEach((role) => {
      roleNameToIdMap.set(role.name, role.id);
    });

    return params.ids.map((name) => roleNameToIdMap.get(name));
  } else {
    return params.ids;
  }
};
