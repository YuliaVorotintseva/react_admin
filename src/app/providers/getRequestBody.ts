import type { CreateParams, UpdateParams } from "react-admin";

import { ROUTES } from "../../shared/config/routes";
import type { DocumentDto, RightDto } from "../../shared/types/types";

export const getRequestBody = (
  resource: string,
  params: CreateParams | UpdateParams,
) => {
  switch (resource) {
    case ROUTES.DEPARTMENTS:
      return JSON.stringify({
        name: params.data.name,
        description: params.data.description,
      });
    case ROUTES.ROLES:
      return JSON.stringify({
        name: params.data.name,
        description: params.data.description,
        rights: params.data.rights as Array<RightDto>,
      });
    case ROUTES.USERS:
      return JSON.stringify({
        email: params.data.email,
        firstName: params.data.firstName,
        lastName: params.data.lastName,
        dateOfBirth: params.data.dateOfBirth,
        roleId: params.data.roleId,
        avatarKey: params.data.avatarKey,
        documents: params.data.documents
          ? (params.data.documents as Array<DocumentDto>).map(
              (document) => document.key,
            )
          : [],
        additionalInformation: params.data.additionalInformation,
      });
    default:
      return JSON.stringify({});
  }
};
