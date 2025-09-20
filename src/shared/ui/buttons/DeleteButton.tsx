import type { FC } from "react";
import { Button, useRecordContext, type RaRecord } from "react-admin";

type DeleteButtonProps = {
  onModalOpen: (record: RaRecord) => void;
};

export const DeleteButton: FC<DeleteButtonProps> = ({ onModalOpen }) => {
  const record = useRecordContext();

  if (!record) {
    return null;
  }

  return (
    <Button color="error" onClick={() => onModalOpen(record)}>
      Удалить
    </Button>
  );
};
