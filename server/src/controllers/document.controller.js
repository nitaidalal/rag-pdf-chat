import { extractTextFromPDF } from "../services/pdf.service.js";
import { splitIntoChunks } from "../services/chunk.service.js";
import { storeChunks } from "../services/pinecone.service.js";


export async function uploadDocument(req, res) {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "PDF file is required",
      });
    }

    const text = await extractTextFromPDF(req.file.buffer);

    if (!text.trim()) {
      return res.status(400).json({
        success: false,
        message: "Could not extract text from PDF",
      });
    }

    const chunks = splitIntoChunks(text);

    const storedChunks = await storeChunks(chunks, req.file.originalname);

    return res.status(200).json({
      success: true,
      message: "PDF processed successfully",
      data: {
        fileName: req.file.originalname,
        characters: text.length,
        chunks: chunks.length,
        storedChunks,
      },
    });
  } catch (error) {
    console.error("PDF processing error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to process PDF",
    });
  }
}
