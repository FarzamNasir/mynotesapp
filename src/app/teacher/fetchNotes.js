"use server";
import { getDb } from "../db";

export default async function fetchNotes(since) {
  const sql = getDb();
  let rows;
  if (since) {
    rows = await sql`
      SELECT n.id as id, n.note as note, f.name as from_user, t.name as to_user 
      FROM notes n 
      JOIN users f ON f.id = n.from_user 
      JOIN users t ON t.id = n.to_user 
      WHERE n.id > ${since} 
      LIMIT 50
    `;
  } else {
    rows = await sql`
      SELECT n.id as id, n.note as note, f.name as from_user, t.name as to_user 
      FROM notes n 
      JOIN users f ON f.id = n.from_user 
      JOIN users t ON t.id = n.to_user 
      LIMIT 50
    `;
  }
  return rows;
}