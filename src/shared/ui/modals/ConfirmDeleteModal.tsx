import { type FC } from "react";
import { Box, Button, Modal, Typography } from "@mui/material";
import { useDelete, useNotify, useRedirect, type RaRecord } from "react-admin";

type ConfirmDeleteModalProps = {
  resource: string;
  record: RaRecord | undefined;
  isModalOpen: boolean;
  onClose: () => void;
};

export const ConfirmDeleteModal: FC<ConfirmDeleteModalProps> = ({
  resource,
  record,
  isModalOpen,
  onClose,
}) => {
  const [deleteOne, { isLoading }] = useDelete();
  const redirect = useRedirect();
  const notify = useNotify();
  const recordName = record?.name
    ? record.name
    : `${record?.firstName} ${record?.lastName}`;

  const handleDelete = async () => {
    if (!record || !record.id) {
      return;
    }

    try {
      await deleteOne(resource, {
        id: record.id,
        previousData: record,
      });
      notify("Удаление прошло успешно", { type: "success" });
      redirect(`/${resource}`);
    } catch (error: unknown) {
      notify(`При удалении произошла ошибка: ${error}`, { type: "error" });
    } finally {
      onClose();
    }
  };

  return (
    <Modal open={isModalOpen} onClose={onClose}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          backgroundColor: "black",
          boxShadow: 24,
          borderRadius: "16px",
          padding: "50px",
        }}
      >
        <Typography variant="h3" gutterBottom>
          Подтверждение удаления
        </Typography>
        <Typography>
          {`Вы вы уверены, что хотите удалить запись ${recordName}?`}
        </Typography>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            gap: 2,
          }}
        >
          <Button onClick={onClose}>Отмена</Button>
          <Button color="error" onClick={handleDelete} disabled={isLoading}>
            Удалить
          </Button>
        </Box>
      </Box>
    </Modal>
  );
};
