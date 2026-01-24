"use server";
import { getDb } from "../db";
import { redirect } from "next/navigation";

export default async function updateUsername(formData) {
  console.log("updateUsername called", formData);

  const username = formData.get("username");
  const id = formData.get("id");

  if (!username || !id) {
    throw new Error("All fields are required");
  }

  const sql = getDb();
  await sql`UPDATE users SET name = ${username} WHERE id = ${id}`;
  redirect("/");
}