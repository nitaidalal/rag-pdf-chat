import { searchSimilarChunks } from "../services/retrieval.service.js";
import { generateAnswer } from "../services/llm.service.js";

export async function askQuestion(req, res) {
  try {
    const { question } = req.body;

    if (!question || !question.trim()) {
      return res.status(400).json({
        success: false,
        message: "Question is required",
      });
    }

    const matches = await searchSimilarChunks(question, 3);
    
    const answer = await generateAnswer(question, matches);

    return res.status(200).json({
      success: true,
      data: {
        question,
        answer,
        sources: matches.map((match) => ({
            id: match.id,
            score: match.score,
            chunkIndex: match.metadata?.chunkIndex,
            fileName: match.metadata?.fileName,
        }))
      },
    });
  } catch (error) {
    console.error("Question search error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to search documents",
      error: error.message,
    });
  }
}
