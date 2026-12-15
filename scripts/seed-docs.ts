import { connectToDatabase } from "../src/lib/mongodb";
import { seedDocuments } from "../src/lib/docs-content";
import { Documentation } from "../src/models/Documentation";

async function seed() {
  await connectToDatabase();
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
  console.log(`Seeded ${seedDocuments.length} documentation articles where missing.`);
  process.exitCode = 0;
  await Documentation.db?.close();
}

seed().catch((error: unknown) => {
  console.error("Documentation seed failed:", error);
  process.exitCode = 1;
});
