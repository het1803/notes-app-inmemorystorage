"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";
import NoteForm from "../../components/NoteForm";

export default function EditNotePage({ params }) {
  const router = useRouter();

  const { id } = use(params);

  const [note, setNote] = useState(null);
  const [errors, setErrors] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    async function loadTargetNote() {
      try {
        const response = await fetch("/api/notes");
        const data = await response.json();
        if (data.success) {
          const target = data.notes.find((item) => item.id === id);
          if (target) {
            setNote(target);
          } else {
            setErrors(["We couldn't find the note you are looking for."]);
          }
        }
      } catch (err) {
        setErrors(["Failed to load the note. Please try refreshing the page."]);
      } finally {
        setIsLoading(false);
      }
    }
    loadTargetNote();
  }, [id]);

  const handleEditSubmit = async (formData) => {
    setIsSubmitting(true);
    setErrors([]);

    try {
      const response = await fetch(`/api/notes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        router.push("/");
        router.refresh();
      } else {
        setErrors(
          data.errors || ["Failed to save your changes. Please try again."],
        );
        setIsSubmitting(false);
      }
    } catch (err) {
      setErrors(["Network error. Please check your connection and try again."]);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-black bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/30 via-black to-black text-white selection:bg-blue-500/30">
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-10 relative z-10">
        <div className="mx-auto max-w-xl mb-8 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-blue-400 drop-shadow-sm">
            Edit Note
          </h1>
          <p className="text-sm text-slate-400 font-light mt-2">
            Make changes to your note below.
          </p>
        </div>

        {errors.length > 0 && (
          <div className="mx-auto max-w-xl mb-6 rounded-xl bg-rose-950/40 border border-rose-500/20 p-4 text-sm font-medium text-rose-300 backdrop-blur-md animate-in fade-in slide-in-from-top-2 duration-300 shadow-lg shadow-rose-900/10">
            {errors.map((err, idx) => (
              <p key={idx} className="flex items-center gap-2">
                <span>⚠️</span> {err}
              </p>
            ))}
          </div>
        )}

        {isLoading ? (
          <div className="text-center text-sm font-medium text-slate-400 py-12 animate-pulse">
            Loading your note...
          </div>
        ) : note ? (
          <div className="mx-auto max-w-xl">
            <NoteForm
              initialTitle={note.title}
              initialContent={note.content}
              onSubmit={handleEditSubmit}
              isSubmitting={isSubmitting}
            />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 px-6 text-center border border-blue-900/30 bg-blue-950/10 rounded-2xl backdrop-blur-sm shadow-[0_0_40px_-15px_rgba(30,58,138,0.3)] mx-auto max-w-xl">
            <span className="text-5xl mb-4 opacity-80 text-blue-400">🔍</span>
            <p className="text-lg font-medium text-white">Note not found</p>
          </div>
        )}
      </main>
    </div>
  );
}
