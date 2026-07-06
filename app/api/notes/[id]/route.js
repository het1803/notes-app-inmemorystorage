import notes from "@/app/lib/store";
import { NextResponse } from "next/server";

export async function DELETE(request, { params }) {
  const { id } = await params;
  const noteIndex = notes.findIndex((note) => note.id === id);

  if (noteIndex === -1) {
    return NextResponse.json(
      { success: false, errors: ["Note not found"] },
      { status: 404 },
    );
  }

  notes.splice(noteIndex, 1);

  return NextResponse.json(
    { success: true, message: "Note deleted successfully" },
    { status: 200 },
  );
}

export async function PUT(request, { params }) {
  const { id } = await params;
  const { title, content } = await request.json();
  let errors = [];

  const trimmedTitle = title ? title.trim() : "";
  if (!trimmedTitle) {
    errors.push("Title must not be empty");
  } else if (trimmedTitle.length < 3) {
    errors.push("Title must be at least 3 characters long");
  } else if (trimmedTitle.length > 100) {
    errors.push("Title must not exceed 100 characters");
  }

  const trimmedContent = content ? content.trim() : "";
  if (!trimmedContent) {
    errors.push("Content must not be empty");
  } else if (trimmedContent.length < 10) {
    errors.push("Content must be at least 10 characters long");
  }

  if (errors.length > 0) {
    return NextResponse.json(
      { success: false, errors: errors },
      { status: 400 },
    );
  }

  const noteIndex = notes.findIndex((note) => note.id === id);

  if (noteIndex === -1) {
    return NextResponse.json(
      { success: false, errors: ["Note not found"] },
      { status: 404 },
    );
  }

  notes[noteIndex] = {
    ...notes[noteIndex],
    title: trimmedTitle,
    content: trimmedContent,
  };

  return NextResponse.json(
    {
      success: true,
      message: "Note updated successfully",
      note: notes[noteIndex],
    },
    { status: 200 },
  );
}
