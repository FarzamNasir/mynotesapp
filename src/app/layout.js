import Link from "next/link";
import "doodle.css/doodle.css";
import "./globals.css";
import { getSession, signOut } from "@/lib/auth";

export const metadata = {
  title: "Note Passer",
  description: "Example app for Frontend Masters",
};

export default async function RootLayout({ children }) {
  const session = await getSession();

  return (
    <html lang="en">
      <body className="doodle">
        <nav>
          <h1>
            <Link href="/">Note Passer</Link>
          </h1>
          {session ? (
            <form action={signOut}>
              <span>Hi, {session.name}!</span>
              <button type="submit">Sign Out</button>
            </form>
          ) : (
            <Link href="/auth/sign-in">Sign In</Link>
          )}
        </nav>
        {children}
      </body>
    </html>
  );
}