import { Button } from "@/components/ui/button";
import Link from "next/link";

export default async function ChatHome() {
  return (
    <div className="grid h-dvh w-dvw text-center items-center justify-center">
      <div>
        <h3 className="mb-5">
          Welcome, Click the button below to begin a new chat
        </h3>
        <Button asChild>
          <Link href="/chat">Start Chat</Link>
        </Button>
      </div>
    </div>
  );
}
