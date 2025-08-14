
import {hashPassword} from "@spark/lib-shared"
import { SuperAdminModel } from "@/models/super-admin.js";
import { logger } from "@spark/lib-shared";

export const createSupperAdmin = async () => {
  const admin = await SuperAdminModel.find({});

  if (admin.length == 0) {
    await SuperAdminModel.create({
      name: "root",
      email:"super-admin@CFY.com",
      password: await hashPassword({rawPassword:"admin-super@CFY2"}),
      isVerified:true

    });
    logger.info("Added super-admin done");
  } else {
    logger.info("Super-admin is exist ");
  }

};
