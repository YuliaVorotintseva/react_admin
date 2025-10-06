import https from "https";
import fs from "fs";
import path from "path";
import { config } from "dotenv";

config();

const url = process.env.OPENAPI_URL;
const outputPath = "./src/shared/types/api/openapi.json";

const dir = path.dirname(outputPath);
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

console.log("Downloading OpenAPI schema from:", url);

const file = fs.createWriteStream(outputPath);

https
  .get(url, (response) => {
    if (response.statusCode !== 200) {
      throw new Error(`Failed to download: ${response.statusCode}`);
    }

    response.pipe(file);

    file.on("finish", () => {
      file.close();
      console.log("OpenAPI schema downloaded successfully to: ", outputPath);
    });
  })
  .on("error", (err) => {
    if (fs.existsSync(outputPath)) {
      fs.unlinkSync(outputPath);
    }
    console.error("Error downloading OpenAPI schema: ", err.message);
    process.exit(1);
  });
