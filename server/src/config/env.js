import "dotenv/config";

const env = {
  port: process.env.PORT || 5000,

  geminiApiKey: process.env.GEMINI_API_KEY,

  pineconeApiKey: process.env.PINECONE_API_KEY,

  pineconeIndexName: process.env.PINECONE_INDEX_NAME,
};

export default env;
