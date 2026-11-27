import pino from "pino";
import { createApp } from "./app.js";

const port = Number(process.env.PORT ?? 3000);
const logger = pino();
const app = createApp({ logger });

app.listen(port, () => {
  logger.info(`Server listening on http://localhost:${port}`);
});
