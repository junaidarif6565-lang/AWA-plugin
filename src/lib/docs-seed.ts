import { Documentation } from "@/models/Documentation";
import { seedDocuments } from "@/lib/docs-content";

export async function ensureDocumentationSeeded() {
  if (await Documentation.exists({})) return;
  await Documentation.bulkWrite(
    seedDocuments.map((doc) => ({
      updateOne: {
        filter: { slug: doc.slug },
        update: { $setOnInsert: { ...doc, published: true } },
        upsert: true,
      },
    })),
    { ordered: false },
  );
}
