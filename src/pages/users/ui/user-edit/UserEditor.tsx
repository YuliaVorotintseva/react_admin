import type { FC } from "react";
import { Edit } from "react-admin";

import { UserForm } from "../user-form/UserForm";

export const UserEditor: FC = (props) => (
  <Edit {...props}>
    <UserForm isEdit={true} />
  </Edit>
);
