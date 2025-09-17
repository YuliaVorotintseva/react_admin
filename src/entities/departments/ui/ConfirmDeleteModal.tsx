import { useState, type FC } from "react";
import { Box, Button, Modal, Typography } from "@mui/material";
import {
  useDelete,
  useNotify,
  useRecordContext,
  useRedirect,
} from "react-admin";

import type { DepartmentDto } from "../../../shared/types/types";

type ConfirmDeleteModalProps = {
  resource: string;
};

export const ConfirmDeleteModal: FC<ConfirmDeleteModalProps> = ({
  resource,
}) => {
  const record: DepartmentDto | undefined = useRecordContext();
  const [deleteOne, { isLoading }] = useDelete();
  const [isOpen, setIsOpen] = useState(false);
  const redirect = useRedirect();
  const notify = useNotify();

  const handleDelete = async () => {
    if (!record || !record.id) {
      return;
    }

    try {
      await deleteOne(resource, {
        id: record.id,
        previousData: record,
      });
      notify("Отдел удален", { type: "success" });
      redirect(`/${resource}`);
    } catch (error: unknown) {
      notify(`При удалении произошла ошибка: ${error}`, { type: "error" });
    } finally {
      setIsOpen(false);
    }
  };

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Удалить</Button>
      <Modal open={isOpen} onClose={() => setIsOpen(false)}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: 400,
            boxShadow: 24,
            borderRadius: 1,
          }}
        >
          <Typography variant="h3" gutterBottom>
            Подтверждение удаления
          </Typography>
          <Typography>
            {`Вы вы уверены, что хотите удалить отдел ${record?.name}?`}
          </Typography>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              gap: 2,
            }}
          >
            <Button onClick={() => setIsOpen(false)}>Отмена</Button>
            <Button color="error" onClick={handleDelete} disabled={isLoading}>
              Удалить
            </Button>
          </Box>
        </Box>
      </Modal>
    </>
  );
};
