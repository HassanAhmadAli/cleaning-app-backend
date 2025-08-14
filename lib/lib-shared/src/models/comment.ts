import mongoose from "mongoose";

import { ModelNames } from "../utils/constants.js";
export const CommentMongooseSchema = new mongoose.Schema(
  {
    text: { type: String, required: true },
    commenterName: { type: String, required: true },
    commenterId: { type: mongoose.Types.ObjectId, required: true },
    date: { type: Date, required: true, default: Date.now },
    email: { type: String, required: true },
    subComments: {
      type: [
        {
          type: mongoose.Types.ObjectId,
          ref: ModelNames.Comment,
        },
      ],
      default: [],
    },
  } as const,
  {
    timestamps: true,
  }
);

export const CommentModel = mongoose.model(
  ModelNames.Comment,
  CommentMongooseSchema
);
export * from "./comment.zod.js"