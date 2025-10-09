import { type FC } from "react";
import { Box, Button, Modal, Typography } from "@mui/material";

type ConfirmDeleteModalProps = {
  headerText: string;
  mainText: string;
  isModalOpen: boolean;
  onClose: () => void;
  handleAction: () => void;
};

export const ConfirmActionModal: FC<ConfirmDeleteModalProps> = ({
  headerText,
  mainText,
  isModalOpen,
  onClose,
  handleAction,
}) => (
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
        {headerText}
      </Typography>
      <Typography>{mainText}</Typography>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Button onClick={onClose}>Отмена</Button>
        <Button color="error" onClick={handleAction}>
          Удалить
        </Button>
      </Box>
    </Box>
  </Modal>
);
