// lib/logger/transports.ts
import fs from "fs";
import pino from "pino";

const logDir = "logs";
if (!fs.existsSync(logDir)) fs.mkdirSync(logDir);

export const fileTransport = pino.transport({
  targets: [
    {
      target: "pino/file",
      options: { destination: `${logDir}/app.log`, mkdir: true },
    },
  ],
});
