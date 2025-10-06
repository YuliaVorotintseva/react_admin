import { useState, type FC } from "react";
import { Chip } from "@mui/material";
import {
  Button,
  Datagrid,
  EditButton,
  List,
  TextField,
  useRecordContext,
  type RaRecord,
} from "react-admin";

import { ConfirmDeleteModal } from "../../../features/modals/ConfirmDeleteModal";
import type { RightDto } from "../../../shared/types/types";

const RightsField: FC = () => {
  const record = useRecordContext();

  if (!record || !record.rights) {
    return null;
  }

  return (
    <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
      {(record.rights as Array<RightDto>).map((right, index) => (
        <Chip
          key={index}
          label={right.name}
          size="small"
          style={{ margin: "10px" }}
        />
      ))}
    </ul>
  );
};

export const RoleList: FC = (props) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [recordToDelete, setRecordToDelete] = useState<RaRecord | undefined>(
    undefined,
  );

  return (
    <>
      <List {...props}>
        <Datagrid rowClick="edit">
          <TextField source="id" />
          <TextField source="name" label="Название роли" />
          <TextField source="description" label="Описание роли" />
          <RightsField />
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
