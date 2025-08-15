'use server'

import { cookies } from "next/headers";
import { signOut } from "next-auth/react";

import api from "@/lib/api";


export const logout = async () => {
    await signOut()
    await api.get("/logout");
};


export async function setChatId() {
    "use server"
    const cookieStore = await cookies();
    let chatId = cookieStore.get("chatId")?.value;
    
    if(!chatId) {
        try {
            const { data } = await api.get("/chat/start");
            chatId = data.id
            cookieStore.set("chatId", data.id, {
                path: "/",
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                maxAge: 60 * 60 * 24,
            });
            cookieStore.set("startedAt", data.started_at, {
                path: "/",
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                maxAge: 60 * 60 * 24,
            });
            
        } catch (error) {
            console.error("chat error", error);
            throw "Error starting chat, please reload to try again";
        }

    }

    return chatId;
}