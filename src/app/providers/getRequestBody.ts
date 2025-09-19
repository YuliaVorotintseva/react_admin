import type { CreateParams, UpdateParams } from "react-admin";

import { ROUTERS } from "../../shared/config/routes";

import type { RightDto } from "../../shared/types/types";

export const getRequestBody = (
  resource: string,
  params: CreateParams | UpdateParams,
) => {
  switch (resource) {
    case ROUTERS.DEPARTMENTS:
      return JSON.stringify({
        name: params.data.name,
        description: params.data.description,
      });
    case ROUTERS.ROLES:
      return JSON.stringify({
        name: params.data.name,
        description: params.data.description,
        rights: params.data.rights as Array<RightDto>,
      });
    case ROUTERS.USERS:
      return JSON.stringify({
        email: params.data.email,
        firstName: params.data.firstName,
        lastName: params.data.lastName,
        dateOfBirth: params.data.dateOfBirth,
        roleId: params.data.roleId,
        avatarKey: params.data.avatarKey,
        documents: params.data.documents as Array<string>,
        additionalInformation: params.data.additionalInformation,
      });
    default:
      return JSON.stringify({});
  }
};
