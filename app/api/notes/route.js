import notes from "@/app/lib/store";
import { NextResponse } from "next/server";

export async function POST(request) {
    let errors = [];
    
    const { title, content } = await request.json();
    if (!title) {
        errors.push("Title is required");
    } else if (title.length < 3) {
        errors.push("Title must be at least 3 characters long");
    } else if (title.length > 100) {
        errors.push("Title must not exceed 100 characters");
    }

    if (!content) {
        errors.push("Content is required");
    } else if (content.length < 10) {
        errors.push("Content must be at least 10 characters long");
    }
    if (errors.length > 0) {
        return NextResponse.json(
            { 
                success: false, 
                errors: errors 
            }, 
            { status: 400 }
        );
    }
    const note = { id: crypto.randomUUID(), title: title, content: content, createdAt: new Date().toISOString() };
    notes.push(note);
    return NextResponse.json(
        { 
            success: true,
            message: "Note created successfully",
            note: note 
        }, 
        { status: 201 }
    );
}

export async function GET(request) {
    return NextResponse.json(
        { 
            success: true, 
            notes: notes 
        }, 
        { status: 200 }
    );
    
}