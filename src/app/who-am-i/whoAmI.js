import { getDb } from "../db";

// this page assumes that you are logged in as user 1
async function getWhoAmI() {
  const sql = getDb();
  const rows = await sql`SELECT * FROM users WHERE id = ${1}`;
  return rows[0];
}

export default async function WhoAmI() {
  const user = await getWhoAmI();

  return (
    <div>
      <h1>Who Am I?</h1>
      <p>
        You are {user.name} and your id is {user.id}
      </p>
    </div>
  );
}