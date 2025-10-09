import type { FC } from "react";
import { Create } from "react-admin";

import { DepartmentForm } from "../department-form/DepartmentForm";

export const DepartmentCreator: FC = (props) => (
  <Create {...props}>
    <DepartmentForm />
  </Create>
);
