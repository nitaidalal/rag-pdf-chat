import { searchSimilarChunks } from "../services/retrieval.service.js";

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

    return res.status(200).json({
      success: true,
      data: {
        question,
        matches,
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
