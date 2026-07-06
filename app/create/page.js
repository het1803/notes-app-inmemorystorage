"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";
import NoteForm from "../components/NoteForm";

export default function CreateNotePage() {
  const router = useRouter();
  const [errors, setErrors] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCreateSubmit = async (formData) => {
    setIsSubmitting(true);
    setErrors([]);

    try {
      const response = await fetch("/api/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        router.push("/");
        router.refresh();
      } else {
        setErrors(
          data.errors || ["Failed to create your note. Please try again."],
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
        {errors.length > 0 && (
          <div className="mx-auto max-w-xl mb-6 rounded-xl bg-rose-950/40 border border-rose-500/20 p-4 text-sm font-medium text-rose-300 backdrop-blur-md animate-in fade-in slide-in-from-top-2 duration-300 shadow-lg shadow-rose-900/10">
            {errors.map((err, idx) => (
              <p key={idx} className="flex items-center gap-2">
                <span>⚠️</span> {err}
              </p>
            ))}
          </div>
        )}

        <div className="mx-auto max-w-xl">
          <NoteForm onSubmit={handleCreateSubmit} isSubmitting={isSubmitting} />
        </div>
      </main>
    </div>
  );
}
