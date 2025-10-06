import { useState, type FC } from "react";
import {
  Button,
  Datagrid,
  EditButton,
  List,
  TextField,
  type RaRecord,
} from "react-admin";

import { ConfirmDeleteModal } from "../../../features/modals/ConfirmDeleteModal";

export const DepartmentList: FC = (props) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState<RaRecord | undefined>(
    undefined,
  );

  return (
    <>
      <List {...props}>
        <Datagrid rowClick="edit">
          <TextField source="id" />
          <TextField source="name" label="Название" />
          <TextField source="description" label="Описание" />
          <EditButton />
          <Button color="error" onClick={() => setIsModalOpen(true)}>
            Удалить
          </Button>
        </Datagrid>
      </List>
      {isModalOpen && (
        <ConfirmDeleteModal
          resource="departments"
          record={recordToDelete}
          isModalOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setRecordToDelete(undefined);
          }}
        />
      )}
    </>
  );
};
