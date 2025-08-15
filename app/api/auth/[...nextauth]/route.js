import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import axios from "axios";

export const authOptions = {
    providers: [
        CredentialsProvider({
            name: "Laravel API",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" },
            },
            async authorize(credentials) {
                try {
                    
                    const { data } = await axios.post(
                        `${process.env.NEXT_PUBLIC_API_URL}/auth`,
                        {
                            email: credentials.email,
                            password: credentials.password,
                        },
                        {
                            headers: {
                                "Content-Type": "application/json",
                            },
                        }
                    );
                    
                    
                    if (!data?.data?.token) {
                        throw new Error("Invalid login");
                    }
                    
                    return {
                        user: data.data.user, // User object returned from the API
                        token: data.data.token, // Laravel personal access token
                    };
                } catch (error) {
                    console.error("Login failed", error.response?.data || error.message);
                    return null;
                }
            },
        }),
    ],
    session: {
        strategy: "jwt",
    },
    callbacks: {
        async jwt({ token, user }) {
            if (user) {
                token.accessToken = user.token; // Store the token in the JWT
                token.user = user.user;
            }
            return token;
        },
        async session({ session, token }) {
            session.accessToken = token.accessToken; // Add the token to the session
            session.user = token.user;
            return session;
        },
    },
    pages: {
        signIn: "/auth",
    },
    secret: process.env.NEXTAUTH_SECRET,
}

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };