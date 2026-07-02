import api from "./api";

// AI RAG endpoint
export const askAI = (question) => {
  return api.post("/api/ai/ask", { question });
};
