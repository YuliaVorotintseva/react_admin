import type { FC } from "react";
import { FileField, FileInput, useInput, useNotify } from "react-admin";

import { uploadFileToS3 } from "../../../shared/api/uploadFileToS3";

export const UploadDocument: FC = () => {
  const {
    field: { onChange, value },
  } = useInput({ source: "documents" });

  const notify = useNotify();

  const handleOnDropAccepted = async (files: File[]) => {
    if (!files || files.length === 0) {
      return;
    }

    try {
      const fileKeys = [];

      for (const file of files) {
        const data = await uploadFileToS3(file, "documents");
        fileKeys.push(data);
      }

      const currentKeys = Array.isArray(value) ? value : [];
      const updatedKeys = [...currentKeys, ...fileKeys];

      onChange(updatedKeys);
    } catch (error: unknown) {
      console.log(error);
      notify("Во время загрузки файлов произошла ошибка", { type: "error" });
    }
  };

  return (
    <>
      <FileInput
        source="documents"
        label="Документы"
        multiple
        accept={{
          "application/pdf": [".pdf"],
          "application/msword": [".doc"],
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
            [".docx"],
          "image/jpeg": [".jpg", ".jpeg"],
          "image/png": [".png"],
        }}
        options={{ onDropAccepted: handleOnDropAccepted }}
      />
      <FileField source="documents" src="url" title="key" />
    </>
  );
};
