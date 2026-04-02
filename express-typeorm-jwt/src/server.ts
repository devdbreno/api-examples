import { createApp } from "./app";
import { config } from "./config";

const bootstrap = async () => {
  const app = await createApp();

  app.listen(config.port, () => {
    console.log(`HTTP server running on http://localhost:${config.port}`);
  });
};

bootstrap().catch((error) => {
  console.error("Failed to start application", error);
  process.exit(1);
});
