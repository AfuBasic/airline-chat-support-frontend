import Home from "./home";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export default async function Agent() {
  const session = await getServerSession(authOptions);

  return <Home session={session} />;
}
