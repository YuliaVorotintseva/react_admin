import { useState, type FC } from "react";
import {
  Datagrid,
  EditButton,
  List,
  TextField,
  type RaRecord,
} from "react-admin";

import { ConfirmDeleteModal } from "../../../shared/ui/modals/ConfirmDeleteModal";
import { DeleteButton } from "../../../shared/ui/buttons/DeleteButton";

export const DepartmentList: FC = (props) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState<RaRecord | undefined>(
    undefined,
  );

  const handleOnModalOpen = (record: RaRecord) => {
    setIsModalOpen(true);
    setRecordToDelete(record);
  };

  return (
    <>
      <List {...props}>
        <Datagrid rowClick="edit">
          <TextField source="id" />
          <TextField source="name" label="Название" />
          <TextField source="description" label="Описание" />
          <EditButton />
          <DeleteButton onModalOpen={handleOnModalOpen} />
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
