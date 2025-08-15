"use client";

import { useEffect, useState } from "react";
import { setChatId } from "@/lib/actions";
import { toast } from "sonner";

export default function Chat() {
  const [chatId, setChatIdState] = useState<string | null | undefined>(null);

  useEffect(() => {
    async function initChat() {
      try {
        const chatId: string | undefined = await setChatId();
        setChatIdState(chatId);
        toast.success("Chat started successfully");
      } catch (error: any) {
        toast.error(error.message);
      }
    }
    initChat();
  }, []); // runs only once on mount

  if (!chatId) return <p>Starting chat...</p>;
}
