import type { FC } from "react";
import { Create } from "react-admin";

import { UserForm } from "./UserForm";

export const UserCreator: FC = (props) => (
  <Create {...props}>
    <UserForm isEdit={false} />
  </Create>
);
