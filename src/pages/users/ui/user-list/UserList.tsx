import { type FC } from "react";
import {
  Datagrid,
  DateField,
  EditButton,
  EmailField,
  ImageField,
  Labeled,
  List,
  ReferenceInput,
  SelectInput,
  TextField,
  TextInput,
  useRecordContext,
} from "react-admin";

import type { DocumentDto } from "../../../../shared/types/types";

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
  const userFilters = [
    <TextInput
      key="lastName"
      source="lastName"
      label="Поиск по фамилии"
      placeholder="Фамилия пользователя"
      alwaysOn
    />,
    <ReferenceInput source="roleName" reference="roles" label="Роль">
      <SelectInput optionText="name" optionValue="name" />
    </ReferenceInput>,
  ];

  return (
    <List {...props} filters={userFilters}>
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
      </Datagrid>
    </List>
  );
};
