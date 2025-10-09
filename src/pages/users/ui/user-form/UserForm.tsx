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
  useDelete,
  useNotify,
  useRecordContext,
  useRedirect,
} from "react-admin";
import { CircularProgress } from "@mui/material";

import { ConfirmActionModal } from "../../../../shared/ui/modals/ConfirmActionModal";
import { ROUTES } from "../../../../shared/config/routes";
import { UploadDocument } from "../../../../features/users/UploadDocument";
import { UploadAvatar } from "../../../../features/users/UploadAvatar";

type UserFormProps = {
  isEdit?: boolean;
};

export const UserForm: FC<UserFormProps> = ({ isEdit = false }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteOne, { isLoading }] = useDelete();
  const record = useRecordContext();
  const redirect = useRedirect();
  const notify = useNotify();

  const handleDelete = async () => {
    if (!record || !record.id) {
      return;
    }

    try {
      await deleteOne("users", {
        id: record.id,
        previousData: record,
      });
      notify("Удаление прошло успешно", { type: "success" });
      redirect(`/${ROUTES.USERS}`);
    } catch (error: unknown) {
      notify(`При удалении произошла ошибка: ${error}`, { type: "error" });
    } finally {
      setIsModalOpen(false);
    }
  };

  return (
    <>
      {record ? (
        <>
          <SimpleForm
            record={{ ...record }}
            toolbar={
              <Toolbar
                sx={{ display: "flex", flexDirection: "row", gap: "50px" }}
              >
                <SaveButton />
                {isEdit && (
                  <Button
                    color="error"
                    disabled={isLoading}
                    onClick={() => setIsModalOpen(true)}
                  >
                    Удалить
                  </Button>
                )}
              </Toolbar>
            }
          >
            <UploadAvatar />
            <TextInput source="email" label="email" fullWidth />
            <TextInput source="firstName" label="Имя пользователя" fullWidth />
            <TextInput
              source="lastName"
              label="Фамилия пользователя"
              fullWidth
            />
            <DateInput
              source="dateOfBirth"
              label="Дата рождения пользователя"
            />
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
            <ConfirmActionModal
              headerText="Подтверждение удаления"
              mainText={`Вы уверены, что хотите удалить запись ${record?.firstName} ${record?.lastName}`}
              isModalOpen={isModalOpen}
              onClose={() => setIsModalOpen(false)}
              handleAction={handleDelete}
            />
          )}
        </>
      ) : (
        <CircularProgress />
      )}
    </>
  );
};
