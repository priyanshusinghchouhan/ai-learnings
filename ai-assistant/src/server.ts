import express from "express";
import chatRouter from "./routes/chat.js"

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/", chatRouter);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});