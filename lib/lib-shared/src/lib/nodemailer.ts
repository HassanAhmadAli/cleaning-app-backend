import nodemailer from "nodemailer";
import { env } from "../utils/env.js";
import { logger } from "../utils/logger.js";

const Transporter = nodemailer.createTransport({
  service: "Yandex",
  auth: {
    user: env.email,
    pass: env.emailpassword,
  },
});
export const sendingMail = async ({
  from,
  to,
  subject,
  text,
}: {
  from: string;
  to: string;
  subject: string;
  text: string;
}) => {
  try {
    return await Transporter.sendMail({ from, to, subject, text });
  } catch (error) {
    logger.error(error);
  }
};
