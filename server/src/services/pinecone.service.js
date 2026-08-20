import pinecone from "../config/pinecone.js";
import env from "../config/env.js";
import { generateDocumentEmbedding } from "./embedding.service.js";

const INDEX_NAME = env.pineconeIndexName;
const NAMESPACE = "documents";

function getIndex() {
  return pinecone.index(INDEX_NAME);
}

export async function storeChunks(chunks, fileName) {
    if (!chunks || chunks.length === 0) {
      throw new Error("No chunks were generated from the PDF");
    }
  const index = getIndex();

  const vectors = [];

  for (let i = 0; i < chunks.length; i++) {
    const chunk = chunks[i];

    const embedding = await generateDocumentEmbedding(chunk);

    vectors.push({
      id: `${fileName}-${i}`,
      values: embedding,
      metadata: {
        text: chunk,
        fileName,
        chunkIndex: i,
      },
    });
  }

  await index.namespace(NAMESPACE).upsert({
    records: vectors,
  });

  return vectors.length;
}
