import { Router } from "express";
import { chat } from "../controllers/chat.js";

const router: Router = Router();

router.post("/chat", chat);

export default router;