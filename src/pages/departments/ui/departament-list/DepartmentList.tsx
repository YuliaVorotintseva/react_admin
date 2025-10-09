import { type FC } from "react";
import { Datagrid, EditButton, List, TextField } from "react-admin";

export const DepartmentList: FC = (props) => (
  <List {...props}>
    <Datagrid rowClick="edit">
      <TextField source="id" />
      <TextField source="name" label="Название" />
      <TextField source="description" label="Описание" />
      <EditButton />
    </Datagrid>
  </List>
);
