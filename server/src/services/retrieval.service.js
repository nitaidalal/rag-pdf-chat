import pinecone from "../config/pinecone.js";
import env from "../config/env.js";
import { generateQueryEmbedding } from "./embedding.service.js";

const INDEX_NAME = env.pineconeIndexName;
const NAMESPACE = "documents";

export async function searchSimilarChunks(question, topK = 3) {
  const index = pinecone.index(INDEX_NAME);

  // 1. Convert user's question into an embedding
  const queryEmbedding = await generateQueryEmbedding(question);

  // 2. Search Pinecone using that embedding
  const result = await index.namespace(NAMESPACE).query({
    vector: queryEmbedding,
    topK,
    includeMetadata: true,
  });

  return result.matches;
}
