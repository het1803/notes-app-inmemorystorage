import Navbar from "./components/Navbar";
import { useState, useEffect } from "react";

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [activeNoteId, setActiveNoteId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showAllNotes, setShowAllNotes] = useState(false);
  useEffect(() => {
    async function fetchNotes() {
      const response = await fetch("/api/notes");
      const data = await response.json();
      if (data.success) {
        setNotes(data.notes);
      }
    }
    fetchNotes();
  }, []);
  async function handleCreateNote() {
    try {
      const response = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: "New Note Title",
          content: "Start typing your note here...",
        }),
      });
      const data = await response.json();

      if (data.success) {
        setNotes([data.note, ...notes]);
        setActiveNoteId(data.note.id);
        setIsEditing(true);
      }
    } catch (error) {
      console.error("Failed to create note:", error);
    }
  }
  async function handleUpdateNote(id, updatedTitle, updatedContent) {
    try {
      const response = await fetch(`/api/notes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: updatedTitle, content: updatedContent }),
      });
      const data = await response.json();
      if (data.success) {
        setNotes(notes.map((note) => (note.id === id ? data.note : note)));
      }
    } catch (error) {
      console.error("Failed to update note:", error);
    }
  }
  async function handleDeleteNote(id) {
    try {
      const response = await fetch(`/api/notes/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();

      if (data.success) {
        setNotes(notes.filter((note) => note.id !== id));
        setActiveNoteId(null);
        setIsEditing(false);
      }
    } catch (error) {
      console.error("Failed to delete note:", error);
    }
  }
  return (
    <div>
      <Navbar />
    </div>
  );
}
