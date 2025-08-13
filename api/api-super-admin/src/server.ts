import { createServer } from "node:http";
import { app } from "@/app.js";
import { ConnectToMongoDb, env, logger } from "@spark/lib-shared";
import { createSupperAdmin } from "@/utils/createSuperAdmin.js";
const server = createServer(app);
try {
    await ConnectToMongoDb();
    await createSupperAdmin();
    server.listen(env.PORT, () => {
        logger.info(`Server is running on port ${env.PORT}`);
    });
} catch (error) {
    logger.error("Failed to connect to MongoDB:", error);
    process.exit(1);
}