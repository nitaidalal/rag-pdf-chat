import express from "express";
import documentRoutes from "./routes/document.routes.js";
import chatRoutes from "./routes/chat.routes.js";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello, World!");
});
app.use("/api/documents", documentRoutes);
app.use("/api/chat", chatRoutes);
const PORT = process.env.PORT || 3000;

export default app;