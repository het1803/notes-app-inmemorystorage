import notes from "@/app/lib/store";
import { NextResponse } from "next/server";

export async function PUT(request, { params }) {
    const { id } = params;
    const { title, content } = await request.json();
    let note = notes.find((note) => note.id === id);
    if (!note) {
        return NextResponse.json(
            { success: false, errors: ["Note not found"] }, 
            { status: 404 }
        );
    }
    let errors = [];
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
            { success: false, errors: errors }, 
            { status: 400 }
        );
    }
    note.title = title;
    note.content = content;
    return NextResponse.json(
        { success: true, message: "Note updated successfully", note: note }, 
        { status: 200 }
    );
}

export async function DELETE(request, { params }) {
    const { id } = params;
    let note = notes.find((note) => note.id === id);
    if (!note) {
        return NextResponse.json(
            { success: false, errors: ["Note not found"] }, 
            { status: 404 }
        );
    }
    notes.splice(notes.indexOf(note), 1);
    return NextResponse.json(
        { success: true, message: "Note deleted successfully" }, 
        { status: 200 }
    );
}