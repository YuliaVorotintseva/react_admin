import { useState, type FC } from "react";
import {
  Button,
  required,
  SaveButton,
  SimpleForm,
  TextField,
  TextInput,
  Toolbar,
  useRecordContext,
} from "react-admin";

import { ConfirmDeleteModal } from "../../../shared/ui/modals/ConfirmDeleteModal";

type DepartmentFormProps = {
  isEdit: boolean;
};

export const DepartmentForm: FC<DepartmentFormProps> = ({ isEdit }) => {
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
        {isEdit && <TextField source="createdAt" label="Дата создания" />}
      </SimpleForm>
      {isModalOpen && (
        <ConfirmDeleteModal
          resource="departments"
          record={record}
          isModalOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </>
  );
};
