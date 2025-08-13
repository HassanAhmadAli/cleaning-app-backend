import { argon2 } from "@/lib/argon.js";
import { SuperAdminModel } from "@/models/super-admin.js";
export const createSupperAdmin = async (): Promise<void> => {
  const admin = await SuperAdminModel.findOne({ role: "super-admin" });
  if (!admin) {
    await SuperAdminModel.create({
      email: "super-admin@gmail.com",
      password: await argon2.hash("123456789"),
      name: "root",
      role: "super-admin",
    });
  }
 // logger.info("Added super-admin done");
};
