import type { FC } from "react";
import { Create } from "react-admin";

import { RoleForm } from "./RoleForm";

export const RoleCreator: FC = (props) => (
  <Create {...props}>
    <RoleForm isEdit={false} />
  </Create>
);
