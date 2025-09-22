import { useState, type FC } from "react";
import {
  Button,
  DateField,
  DateInput,
  Labeled,
  ReferenceInput,
  required,
  SaveButton,
  SelectInput,
  SimpleForm,
  TextField,
  TextInput,
  Toolbar,
  useRecordContext,
} from "react-admin";

import { ConfirmDeleteModal } from "../../../shared/ui/modals/ConfirmDeleteModal";
import { UploadDocument } from "./UploadDocument";
import { UploadAvatar } from "./UploadAvatar";

type UserFormProps = {
  isEdit: boolean;
};

export const UserForm: FC<UserFormProps> = ({ isEdit = false }) => {
  const record = useRecordContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <SimpleForm
        record={{ ...record }}
        toolbar={
          <Toolbar sx={{ display: "flex", flexDirection: "row", gap: "50px" }}>
            <SaveButton />
            {isEdit && (
              <Button color="error" onClick={() => setIsModalOpen(true)}>
                Удалить
              </Button>
            )}
          </Toolbar>
        }
      >
        <UploadAvatar isEdit />
        <TextInput source="email" label="email" fullWidth />
        <TextInput source="firstName" label="Имя пользователя" fullWidth />
        <TextInput source="lastName" label="Фамилия пользователя" fullWidth />
        <DateInput source="dateOfBirth" label="Дата рождения пользователя" />
        <ReferenceInput source="roleId" reference="roles" label="Роль">
          <SelectInput
            optionText="name"
            optionValue="id"
            validate={required()}
            emptyValue=""
          />
        </ReferenceInput>
        <TextInput
          source="additionalInformation"
          label="Дополнительная информация о пользователе"
          rows={3}
          multiline
          fullWidth
        />

        {isEdit && (
          <>
            <Labeled source="Дата создания пользователя">
              <DateField source="createdAt" />
            </Labeled>
            <Labeled source="S3-ключ к изображению аватара">
              <TextField source="avatarKey" />
            </Labeled>
          </>
        )}

        <UploadDocument />
      </SimpleForm>
      {isModalOpen && (
        <ConfirmDeleteModal
          resource="users"
          record={record}
          isModalOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  );
};
