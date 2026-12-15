import mongoose, { Schema } from "mongoose";

const DocumentationSchema = new Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: { type: String, required: true, trim: true, maxlength: 80 },
    content: { type: String, required: true, maxlength: 30000 },
    published: { type: Boolean, default: false },
  },
  { timestamps: { createdAt: true, updatedAt: true } },
);

export const Documentation =
  mongoose.models.Documentation ||
  mongoose.model("Documentation", DocumentationSchema);
