import type { FC } from "react";
import { Datagrid, EditButton, List, TextField } from "react-admin";

import { ConfirmDeleteModal } from "../../../shared/ui/modals/ConfirmDeleteModal";

export const DepartmentList: FC = (props) => (
  <List {...props}>
    <Datagrid rowClick="edit">
      <TextField source="id" />
      <TextField source="name" label="Название" />
      <TextField source="description" label="Описание" />
      <EditButton />
      <ConfirmDeleteModal resource="departments" />
    </Datagrid>
  </List>
);
