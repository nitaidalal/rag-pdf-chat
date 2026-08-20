import ai from "../config/gemini.js";

const EMBEDDING_MODEL = "gemini-embedding-001";
const EMBEDDING_DIMENSION = 768;

export async function generateEmbedding(text, taskType) {
  const response = await ai.models.embedContent({
    model: EMBEDDING_MODEL,
    contents: text,
    config: {
      taskType,
      outputDimensionality: EMBEDDING_DIMENSION,
    },
  });

  return response.embeddings[0].values;
}

export async function generateDocumentEmbedding(text) {
  return generateEmbedding(text, "RETRIEVAL_DOCUMENT");
}

export async function generateQueryEmbedding(text) {
  return generateEmbedding(text, "RETRIEVAL_QUERY");
}
