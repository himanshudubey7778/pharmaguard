import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { username, password } = body;

        // TODO: Replace with real database verification
        if (username === "admin" && password === "password123") {
            const response = NextResponse.json(
                { message: "Login successful" },
                { status: 200 }
            );

            // Set a secure, HTTP-only cookie
            response.cookies.set("auth_token", "valid_token", {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
                maxAge: 60 * 60 * 24, // 1 day
                path: "/",
            });

            return response;
        }

        return NextResponse.json(
            { error: "Invalid credentials" },
            { status: 401 }
        );
    } catch (error) {
        return NextResponse.json(
            { error: "An error occurred during login" },
            { status: 500 }
        );
    }
}
