import type { FC } from "react";
import { Create } from "react-admin";

import { DepartmentForm } from "./DepartmentForm";

export const DepartmentCreator: FC = (props) => (
  <Create {...props}>
    <DepartmentForm isEdit={false} />
  </Create>
);
