import pool from "./connection.js";
import type { ModelMessage } from "ai";

export async function saveMessage(role: ModelMessage["role"], content: ModelMessage["content"],  conversationId: bigint) {
    const text = ` INSERT INTO messages(role, content, conversation_id)
                     VALUES($1, $2, $3)
    `;

    const values = [role, JSON.stringify(content), conversationId];
    await pool.query(text, values);
}