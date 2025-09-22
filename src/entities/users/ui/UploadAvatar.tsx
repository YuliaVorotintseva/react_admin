import { type FC, useState, useRef } from "react";
import {
  useRecordContext,
  useDataProvider,
  useRefresh,
  useNotify,
  useInput,
  TextInput,
  ImageField,
  FileInput,
} from "react-admin";
import { Button, Box, Modal, Typography } from "@mui/material";
import AvatarEditor from "react-avatar-editor";

import { uploadFileToS3 } from "../../../shared/api/uploadFileToS3";

type UploadAvatarProps = {
  isEdit: boolean;
};

export const UploadAvatar: FC<UploadAvatarProps> = ({ isEdit }) => {
  const [image, setImage] = useState<File | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const editorRef = useRef<AvatarEditor>(null);
  const record = useRecordContext();
  const dataProvider = useDataProvider();
  const refresh = useRefresh();
  const notify = useNotify();

  const {
    field: { onChange: onChangeUrl, value: avatarUrl },
  } = useInput({ source: "avatarUrl" });

  const {
    field: { onChange: onChangeKey },
  } = useInput({ source: "avatarKey" });

  const handleOnDropAccepted = (files: File[]) => {
    if (files && files[0]) {
      setImage(files[0]);
    }
  };

  const handleCrop = async () => {
    if (!editorRef.current) {
      return;
    }

    const canvas = editorRef.current.getImageScaledToCanvas();

    canvas.toBlob(async (blob) => {
      if (!blob) {
        return;
      }

      try {
        const file = new File([blob], "avatar.png", {
          type: blob.type || "image/png",
        });
        const { url, key } = await uploadFileToS3(file, "images");

        onChangeUrl(url);
        onChangeKey(key);

        if (isEdit && record?.id) {
          await dataProvider.update("users", {
            id: record.id,
            data: { ...record, avatarUrl: url, avatarKey: key },
            previousData: record,
          });

          notify("Аватар обновлен", { type: "success" });
          refresh();
        } else {
          notify("Аватар загружен", { type: "info" });
        }

        setIsOpen(false);
      } catch (error: unknown) {
        console.log(error);
        notify("Ошибка при загрузке аватара", { type: "error" });
      }
    }, "image/png");
  };

  return (
    <>
      <TextInput source="avatarKey" type="hidden" />

      <Box mb={2}>
        {avatarUrl && (
          <ImageField source="avatarUrl" title="Аватар" sx={{ mb: 1 }} />
        )}
        <Button variant="outlined" onClick={() => setIsOpen(true)}>
          {avatarUrl ? "Изменить аватар" : "Загрузить аватар"}
        </Button>
      </Box>

      <Modal open={isOpen} onClose={() => setIsOpen(false)}>
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            bgcolor: "background.paper",
            p: 4,
            width: 350,
            borderRadius: 2,
          }}
        >
          <Typography variant="h6" gutterBottom>
            Редактирование аватара
          </Typography>

          {image && (
            <Box mb={2} display="flex" justifyContent="center">
              <AvatarEditor
                ref={editorRef}
                image={image}
                width={250}
                height={250}
                border={50}
                borderRadius={125}
                color={[255, 255, 255, 0.6]}
                scale={1}
                rotate={0}
              />
            </Box>
          )}

          <FileInput
            source="avatarUrl"
            multiple={false}
            accept={{
              "image/jpeg": [".jpg", ".jpeg"],
              "image/png": [".png"],
            }}
            options={{ onDropAccepted: handleOnDropAccepted }}
          />

          <Box mt={2} display="flex" justifyContent="flex-end">
            <Button
              variant="outlined"
              onClick={() => setIsOpen(false)}
              sx={{ mr: 1 }}
            >
              Отмена
            </Button>
            <Button variant="contained" onClick={handleCrop} disabled={!image}>
              Сохранить
            </Button>
          </Box>
        </Box>
      </Modal>
    </>
  );
};
