import type { FC } from "react";
import { Create } from "react-admin";

import { RoleForm } from "../role-form/RoleForm";

export const RoleCreator: FC = (props) => (
  <Create {...props}>
    <RoleForm />
  </Create>
);
