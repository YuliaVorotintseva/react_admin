import { useState, type FC } from "react";
import {
  Datagrid,
  DateField,
  EditButton,
  EmailField,
  ImageField,
  Labeled,
  List,
  TextField,
  useRecordContext,
  type RaRecord,
} from "react-admin";

import { ConfirmDeleteModal } from "../../../shared/ui/modals/ConfirmDeleteModal";
import { DeleteButton } from "../../../shared/ui/buttons/DeleteButton";
import type { DocumentDto } from "../../../shared/types/types";

const DocumentsField: FC = () => {
  const record = useRecordContext();

  if (!record || !record.documents) {
    return null;
  }

  return (
    <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
      {(record.documents as Array<DocumentDto>).map((document, index) => {
        return (
          <li key={index}>
            {document.key}
            <hr />
          </li>
        );
      })}
    </ul>
  );
};

export const UserList: FC = (props) => {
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
        <Datagrid>
          <TextField source="id" />
          <EmailField source="email" label="email" />
          <TextField source="firstName" label="Имя пользователя" />
          <TextField source="lastName" label="Фамилия пользователя" />
          <DateField source="dateOfBirth" label="Дата рождения пользователя" />
          <TextField source="roleId" label="ID роли" />
          <TextField source="avatarKey" label="S3-ключ к изображению аватара" />
          <ImageField source="avatarUrl" label="Аватар" />

          <Labeled source="Документы пользователя">
            <DocumentsField />
          </Labeled>

          <TextField
            source="additionalInformation"
            label="Дополнительная информация о пользователе"
          />

          <EditButton />
          <DeleteButton onModalOpen={handleOnModalOpen} />
        </Datagrid>
      </List>
      {isModalOpen && (
        <ConfirmDeleteModal
          resource="users"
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
