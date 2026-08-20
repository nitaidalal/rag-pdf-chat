import pinecone from "./pinecone.js";
import env from "./env.js";

const INDEX_DIMENSION = 768;

export async function initializePinecone() {
  const indexName = env.pineconeIndexName;

  const existingIndexes = await pinecone.listIndexes();

  const exists = existingIndexes.indexes?.some(
    (index) => index.name === indexName,
  );

  if (exists) {
    console.log(`✅ Pinecone index "${indexName}" already exists`);
    return;
  }

  console.log(`⏳ Creating Pinecone index "${indexName}"...`);

  await pinecone.createIndex({
    name: indexName,
    dimension: INDEX_DIMENSION,
    metric: "cosine",
    spec: {
      serverless: {
        cloud: "aws",
        region: "us-east-1",
      },
    },
  });

  console.log(`✅ Pinecone index "${indexName}" created`);
}
