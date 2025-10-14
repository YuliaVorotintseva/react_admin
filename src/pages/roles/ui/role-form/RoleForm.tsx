import { useState, type FC } from "react";
import {
  Button,
  required,
  SaveButton,
  SelectArrayInput,
  SimpleForm,
  TextField,
  TextInput,
  Toolbar,
  useDelete,
  useNotify,
  useRecordContext,
  useRedirect,
} from "react-admin";

import { ROUTES } from "../../../../shared/config/routes";
import type { RightDto } from "../../../../shared/types/types";
import { ConfirmActionModal } from "../../../../shared/ui/modals/ConfirmActionModal";

type RoleFormProps = {
  isEdit?: boolean;
};

export const RoleForm: FC<RoleFormProps> = ({ isEdit }) => {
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
      await deleteOne("roles", {
        id: record.id,
        previousData: record,
      });
      notify("Удаление прошло успешно", { type: "success" });
      redirect(`/${ROUTES.ROLES}`);
    } catch (error: unknown) {
      notify(`При удалении произошла ошибка: ${error}`, { type: "error" });
    } finally {
      setIsModalOpen(false);
    }
  };

  const rights: Array<RightDto> = [
    { name: "Создание пользователя" },
    { name: "Просмотр данных пользователя" },
    { name: "Редактирование данных пользователя" },
    { name: "Удаление пользователя" },
    { name: "Создание роли" },
    { name: "Просмотр роли" },
    { name: "Редактирование роли" },
    { name: "Удаление роли" },
    { name: "Создание отдела" },
    { name: "Просмотр отдела" },
    { name: "Редактирование данных отдела" },
    { name: "Удаление отдела" },
  ];

  return (
    <>
      <SimpleForm
        record={{ ...record }}
        toolbar={
          <Toolbar sx={{ display: "flex", flexDirection: "row", gap: "50px" }}>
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
        <TextInput
          source="name"
          label="Название"
          validate={required()}
          fullWidth
        />
        <TextInput
          source="description"
          label="Описание"
          validate={required()}
          multiline
          rows={3}
          fullWidth
        />
        <SelectArrayInput
          source="rights"
          label="Права"
          choices={rights}
          optionText="name"
          optionValue="name"
          format={(selectedRights: RightDto[]) =>
            Array.isArray(selectedRights)
              ? selectedRights.map((right) => right.name).filter(Boolean)
              : []
          }
          parse={(selectedNames: string[]) =>
            selectedNames
              .map((name) => rights.find((right) => right.name === name))
              .filter(Boolean)
          }
          validate={required()}
          fullWidth
        />
        {isEdit && <TextField source="createdAt" label="Дата создания" />}
      </SimpleForm>
      {isModalOpen && (
        <ConfirmActionModal
          headerText="Подтверждение удаления"
          mainText={`Вы уверены, что хотите удалить запись ${record?.name}`}
          isModalOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          handleAction={handleDelete}
        />
      )}
    </>
  );
};
