import { query } from "./db";

export interface User {
  id: number;
  email: string;
  name: string;
  level: number;
  team: number;
}

export async function findUserByEmail(email: string): Promise<User | null> {
  const result = await query("SELECT * FROM users WHERE email = $1", [email]);
  return result.rows[0] || null;
}

export async function createUser(email: string, name: string): Promise<User> {
  const result = await query(
    "INSERT INTO users (id, email, name, level, team) VALUES (DEFAULT, $1, $2, 1, 1) RETURNING *",
    [email, name]
  );
  return result.rows[0];
}

export async function findOrCreateUser(
  email: string,
  name: string
): Promise<User> {
  const existing = await findUserByEmail(email);
  if (existing) {
    return existing;
  }
  return createUser(email, name);
}