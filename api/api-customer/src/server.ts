import { createServer } from "node:http";
import { app } from "@/app.js";
import { ConnectToMongoDb, env, logger } from "@spark/lib-shared";
const server = createServer(app);
try {
    await ConnectToMongoDb();
    server.listen(env.PORT, () => {
        logger.info(`Server is running on port ${env.PORT}`);
    });
} catch (error) {
    logger.error("Failed to connect to MongoDB:", error);
    process.exit(1);
}