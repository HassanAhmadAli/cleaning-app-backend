import mongoose, { type InferSchemaType } from "mongoose";
import jsonwebtoken from "jsonwebtoken";
import _ from "lodash";
import { hash, verify } from "argon2";
import { env } from "../utils/env.js";
import { sendingMail } from "../lib/nodemailer.js";

const UserMongooseSchema = new mongoose.Schema(
  {
    name: { type: mongoose.SchemaTypes.String, required: true },
    email: { type: mongoose.SchemaTypes.String, required: true, unique: true },
    password: { type: mongoose.SchemaTypes.String, required: true },
    isVerified: {
      type: mongoose.SchemaTypes.Boolean,
      required: false,
      default: false,
    },
    verificationPin: {
      pin: { type: mongoose.SchemaTypes.Number, required: false },
      expiresAt: { type: Date, required: false },
    },
  },
  { timestamps: true }
);
export interface UserDoc extends InferSchemaType<typeof UserMongooseSchema> {
  getJsonWebToken: () => string;
  setVerificationPin: () => Promise<number>;
  sendVerificationEmail: () => Promise<void>;
}

UserMongooseSchema.methods.getJsonWebToken = function (): string {
  const token = jsonwebtoken.sign(_.pick(this, "_id"), env.jwtPrivateKey);
  return token;
};
UserMongooseSchema.methods.setVerificationPin =
  async function (): Promise<number> {
    let pin = 123456;
    if (env.email != undefined) {
      pin = Math.floor(100000 + Math.random() * 900000); // 6-digit pin
    }
    this.verificationPin = {
      pin: pin,
      expiresAt: new Date(Date.now() + 30 * 60 * 1000), // Expires in 30 minutes
    };
    await this.save();
    return pin;
  };
UserMongooseSchema.methods.sendVerificationEmail =
  async function (): Promise<void> {
    if (env.email != undefined) {
      await sendingMail({
        from: env.email,
        to: this.email,
        subject: "Confirmation Code to register for CFY Store",
        text: `please enter the following pin in the page to continue<br/>${this.verificationPin.pin}`,
      });
    }
  };
export const UserModel = mongoose.model<UserDoc>("User", UserMongooseSchema);

export const hashPassword = hash;

export const comparePasswordWithHash = verify;

export * from "./user.zod.js"