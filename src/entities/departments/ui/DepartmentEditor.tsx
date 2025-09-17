import type { FC } from "react";
import { Edit } from "react-admin";

import { DepartmentForm } from "./DepartmentForm";

export const DepartmentEditor: FC = (props) => (
  <Edit {...props}>
    <DepartmentForm isEdit={true} />
  </Edit>
);
