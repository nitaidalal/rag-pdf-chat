
const CHUNK_SIZE = 500; 
const CHUNK_OVERLAP = 100; 

export const splitIntoChunks = (text) => {
  const words = text.replace(/\s+/g, " ").trim().split(" ");

  const chunks = [];
  let start = 0;

  while (start < words.length) {
    const end = Math.min(start + CHUNK_SIZE, words.length);
    const chunk = words.slice(start, end).join(" ");
    chunks.push(chunk);

    if (end === words.length) {
      break;
    }

    start = end - CHUNK_OVERLAP; 
  }

  return chunks;
}
