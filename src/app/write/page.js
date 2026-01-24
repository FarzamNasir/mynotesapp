import { getDb } from "../db";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import postNote from "./postNote";

export default async function Write() {
  const session = await getSession();
  
  if (!session) {
    redirect("/auth/sign-in");
  }

  async function getUsers() {
    const sql = getDb();
    return sql`SELECT * FROM users`;
  }
  const users = await getUsers();

  return (
    <div>
      <fieldset className="note-fieldset">
        <legend>Write a new note</legend>
        <p>Sending as: <strong>{session.name}</strong></p>
        <form action={postNote} className="note-form">
          <input type="hidden" name="from_user" value={session.id} />
          <label>
            To
            <select name="to_user">
              {users
                .filter((user) => user.id !== session.id)
                .map((user) => (
                  <option key={user.id} value={user.id}>
                    {user.name}
                  </option>
                ))}
            </select>
          </label>
          <label>
            Note
            <textarea name="note" />
          </label>
          <button type="submit">Save</button>
        </form>
      </fieldset>
    </div>
  );
}