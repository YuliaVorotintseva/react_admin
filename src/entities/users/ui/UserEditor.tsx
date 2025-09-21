import type { FC } from "react";
import { Edit } from "react-admin";

import { UserForm } from "./UserForm";

export const UserEditor: FC = (props) => (
  <Edit {...props}>
    <UserForm isEdit={true} />
  </Edit>
);
