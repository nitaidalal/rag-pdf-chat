import gemini from "../config/gemini.js";

const MODEL = "gemini-3.5-flash";

export async function generateAnswer(question, matches) {
  const context = matches
    .map((match, index) => {
      return `[Context ${index + 1}]
${match.metadata.text}`;
    })
    .join("\n\n");

  const prompt = `
You are a helpful assistant answering questions from a document.

Use ONLY the information provided in the context below.

If the answer cannot be found in the context, say:
"I couldn't find the answer in the provided document."

Do not make up information. 
Answer the question based on the context provided.
Answer length should be concise and to the point.

CONTEXT:
${context}

QUESTION:
${question}

ANSWER:
`;

  const response = await gemini.models.generateContent({
    model: MODEL,
    contents: prompt,
  });

  return response.text;
}
