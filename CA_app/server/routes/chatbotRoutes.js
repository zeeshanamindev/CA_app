import { Router } from "express";
import { answerCAQuestion } from "../data/chatbot.js";

const router = Router();
const MAX_MESSAGES = 12;
const MAX_MESSAGE_LENGTH = 4000;

router.post("/", (req, res) => {
  const { messages } = req.body || {};
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_MESSAGES) {
    return res.status(400).json({ error: "Please send a valid chat message." });
  }

  const lastUserMessage = [...messages].reverse().find((message) => message?.role === "user");
  const question = lastUserMessage?.content;
  if (typeof question !== "string" || !question.trim()) {
    return res.status(400).json({ error: "Please type a question before sending." });
  }
  if (question.length > MAX_MESSAGE_LENGTH) {
    return res.status(400).json({ error: "Please shorten your question and try again." });
  }

  return res.json({ reply: answerCAQuestion(question.trim()) });
});

export default router;
