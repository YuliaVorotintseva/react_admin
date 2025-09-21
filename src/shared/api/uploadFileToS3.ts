import { fetchUtils } from "react-admin";
import axios from "axios";

import { getHeaders } from "./getHeaders";
import { REQUEST_URL } from "../config/env";
import { ROUTES } from "../config/routes";

export const uploadFileToS3 = async (file: File, bucketFolder: string) => {
  const response = await fetchUtils.fetchJson(
    `${REQUEST_URL}/${ROUTES.FILES}`,
    {
      method: "POST",
      body: JSON.stringify({
        extension: file.name.split(".").pop(),
        bucketFolder,
      }),
      headers: new Headers(getHeaders()),
    },
  );

  const { url, fileKey } = response.json;

  await axios.put(url, {
    body: file,
    headers: getHeaders(file.type),
  });

  return { url, key: fileKey };
};
