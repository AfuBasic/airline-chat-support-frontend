"use client";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { signIn, useSession } from "next-auth/react";
import { redirect, useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginForm() {
  const { data: session } = useSession();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    const response = await signIn("credentials", {
      email: email,
      password: password,
      redirect: false,
    });

    if (!response?.ok) {
      setError("Invalid login credentials");
    }

    if (response?.ok) {
      router.push("/"); // Redirect to home page on successful login
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleLogin}>
      <div className="flex items-center justify-center min-h-screen p-8">
        <Card className="w-full max-w-md rounded-none p-4">
          <CardHeader className="my-5">
            <CardTitle>
              <div className="text-center">Welcome to your Agent Portal</div>
            </CardTitle>
            <CardDescription>
              Please enter your email and password to continue
            </CardDescription>
          </CardHeader>
          <CardContent>
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 p-2 text-sm mb-4 rounded relative">
                <p>Invalid Login Credentials</p>
              </div>
            )}
            <div className="flex flex-col gap-6">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div className="grid gap-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                </div>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex-col gap-2 mb-5">
            <Button type="submit" className="w-full">
              {loading ? "Checking..." : "Login"}
            </Button>
          </CardFooter>
        </Card>
      </div>
    </form>
  );
}
