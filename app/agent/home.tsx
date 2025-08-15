"use client";
import { Button } from "@/components/ui/button";
import { Session } from "next-auth";
import { logout } from "@/lib/actions";

interface AgentHomeProps {
  session: Session | null;
}

export default function Home({ session }: AgentHomeProps) {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      Welcome to the Agent Portal
      <Button onClick={async () => await logout()}>
        Logout {session?.user?.name}
      </Button>
    </div>
  );
}
