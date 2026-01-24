import ClientPage from "./clientPage";
import WhoAmI from "./whoAmI";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function WhoAmIPage() {
  const session = await getSession();
  
  if (!session) {
    redirect("/auth/sign-in");
  }

  return (
    <ClientPage id={session.id}>
      <WhoAmI />
    </ClientPage>
  );
}