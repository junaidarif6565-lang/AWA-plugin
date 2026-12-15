import mongoose, { Schema } from "mongoose";

const DownloadSchema = new Schema(
  {
    pluginVersion: { type: String, required: true, unique: true },
    downloadCount: { type: Number, default: 0, min: 0 },
    downloadedAt: { type: Date, default: Date.now },
  },
  { timestamps: false },
);

export const Download =
  mongoose.models.Download || mongoose.model("Download", DownloadSchema);
