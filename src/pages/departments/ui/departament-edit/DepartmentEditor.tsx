import type { FC } from "react";
import { Edit } from "react-admin";

import { DepartmentForm } from "../department-form/DepartmentForm";

export const DepartmentEditor: FC = (props) => (
  <Edit {...props}>
    <DepartmentForm isEdit={true} />
  </Edit>
);
