import pool from "./connection.js";

export async function getMessages(conversation_id: bigint) {
    const text =  `
       SELECT role, content FROM messages
       WHERE conversation_id = $1
       ORDER BY id ASC
    `

    const values = [conversation_id];
    const result = await pool.query(text, values);

    return result.rows;
}