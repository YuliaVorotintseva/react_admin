import type { FC } from "react";
import { Edit } from "react-admin";

import { RoleForm } from "../role-form/RoleForm";

export const RoleEditor: FC = (props) => (
  <Edit {...props}>
    <RoleForm isEdit={true} />
  </Edit>
);
