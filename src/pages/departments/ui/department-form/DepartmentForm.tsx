import { useState, type FC } from "react";
import {
  Button,
  required,
  SaveButton,
  SimpleForm,
  TextField,
  TextInput,
  Toolbar,
  useDelete,
  useNotify,
  useRecordContext,
  useRedirect,
} from "react-admin";

import { ConfirmActionModal } from "../../../../shared/ui/modals/ConfirmActionModal";
import { ROUTES } from "../../../../shared/config/routes";

type DepartmentFormProps = {
  isEdit?: boolean;
};

export const DepartmentForm: FC<DepartmentFormProps> = ({ isEdit }) => {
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
      await deleteOne("departments", {
        id: record.id,
        previousData: record,
      });
      notify("Удаление прошло успешно", { type: "success" });
      redirect(`/${ROUTES.DEPARTMENTS}`);
    } catch (error: unknown) {
      notify(`При удалении произошла ошибка: ${error}`, { type: "error" });
    } finally {
      setIsModalOpen(false);
    }
  };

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
          label="Название отдела"
          validate={required()}
          fullWidth
        />
        <TextInput
          source="description"
          label="Описание отдела"
          rows={3}
          validate={required()}
          multiline
          fullWidth
        />
        <TextField source="createdAt" label="Дата создания" />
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
