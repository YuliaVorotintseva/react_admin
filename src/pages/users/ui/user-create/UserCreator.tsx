import type { FC } from "react";
import { Create } from "react-admin";

import { UserForm } from "../user-form/UserForm";

export const UserCreator: FC = (props) => (
  <Create {...props}>
    <UserForm />
  </Create>
);
