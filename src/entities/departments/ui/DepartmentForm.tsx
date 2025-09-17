import type { FC } from "react";
import {
  DeleteButton,
  required,
  SaveButton,
  SimpleForm,
  TextField,
  TextInput,
  Toolbar,
} from "react-admin";

type DepartmentFormProps = {
  isEdit: boolean;
};

export const DepartmentForm: FC<DepartmentFormProps> = ({ isEdit }) => (
  <SimpleForm
    toolbar={
      <Toolbar>
        <SaveButton />
        {isEdit && <DeleteButton />}
      </Toolbar>
    }
  >
    <TextInput
      source="name"
      label="Название отдела"
      validate={required()}
      fullWidth
    />
    <TextInput
      source="description"
      label="Описание"
      rows={3}
      multiline
      fullWidth
    />
    {isEdit && <TextField source="createdAt" label="Дата создания" />}
  </SimpleForm>
);
