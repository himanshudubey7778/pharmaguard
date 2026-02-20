
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const { name, email, password } = await req.json();

        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 1500));

        if (!name || !email || !password) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        // Simulate existing user check
        if (email === "test@example.com") {
            return NextResponse.json(
                { error: "User already exists" },
                { status: 409 }
            );
        }

        // Simulate successful user creation
        return NextResponse.json(
            { message: "User created successfully" },
            { status: 201 }
        );

    } catch (error) {
        return NextResponse.json(
            { error: "Internal server error" },
            { status: 500 }
        );
    }
}
