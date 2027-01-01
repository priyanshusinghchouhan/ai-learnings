import pool from "./connection.js";

export async function createConversation(userID: bigint, title: string) {

    const text = `
        INSERT INTO conversations(title, user_id)
          VALUES($1, $2)
        RETURNING id;
    `

    const values = [title, userID];
    const result = await pool.query(text, values);

    return BigInt(result.rows[0].id);
}