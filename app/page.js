"use client";

import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import NoteCard from "./components/NoteCard";

export default function HomePage() {
  const [notes, setNotes] = useState([]);
  const [errors, setErrors] = useState([]);
  const [successMessage, setSuccessMessage] = useState("");

  useEffect(() => {
    async function fetchNotes() {
      try {
        const response = await fetch("/api/notes");
        const data = await response.json();
        if (data.success) {
          setNotes(data.notes);
        }
      } catch (err) {
        setErrors([
          "Failed to establish communications with the backend data store.",
        ]);
      }
    }
    fetchNotes();
  }, []);

  const handleDelete = async (id) => {
    setErrors([]);
    setSuccessMessage("");

    try {
      const response = await fetch(`/api/notes/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();

      if (data.success) {
        setNotes(notes.filter((note) => note.id !== id));
        setSuccessMessage("Note deleted successfully!");
      } else {
        setErrors(data.errors || ["An error occurred during deletion."]);
      }
    } catch (err) {
      setErrors(["Network connection error during execution."]);
    }
  };

  return (
    <div className="min-h-screen bg-black bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/30 via-black to-black text-white selection:bg-blue-500/30">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-10 relative z-10">
        {successMessage && (
          <div className="mb-8 rounded-xl bg-emerald-950/40 border border-emerald-500/20 p-4 text-sm font-medium text-emerald-300 backdrop-blur-md animate-in fade-in slide-in-from-top-2 duration-300 shadow-lg shadow-emerald-900/10">
            <span className="mr-2"></span> {successMessage}
          </div>
        )}

        {errors.length > 0 && (
          <div className="mb-8 rounded-xl bg-rose-950/40 border border-rose-500/20 p-4 text-sm font-medium text-rose-300 backdrop-blur-md animate-in fade-in slide-in-from-top-2 duration-300 shadow-lg shadow-rose-900/10">
            {errors.map((err, idx) => (
              <p key={idx} className="flex items-center gap-2">
                <span>❌</span> {err}
              </p>
            ))}
          </div>
        )}

        <div className="mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-blue-400 drop-shadow-sm">
            Your Notes
          </h1>
        </div>

        {notes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 px-6 text-center border border-blue-900/30 bg-blue-950/10 rounded-2xl backdrop-blur-sm shadow-[0_0_40px_-15px_rgba(30,58,138,0.3)]">
            <span className="text-6xl mb-6 opacity-80 drop-shadow-lg text-blue-400">
              📋
            </span>
            <h3 className="text-2xl font-semibold text-white mb-3">
              No Notes found
            </h3>
            <p className="text-slate-400 max-w-md font-light">
              Click{" "}
              <span className="text-blue-400 font-medium tracking-wide">
                "+ New Note"
              </span>{" "}
              in the navbar above to start taking notes.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {notes.map((note) => (
              <NoteCard key={note.id} note={note} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
