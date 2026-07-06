"use client";

import { useState } from "react";
import Link from "next/link";

export default function NoteForm({
  initialTitle = "",
  initialContent = "",
  onSubmit,
  isSubmitting = false,
}) {
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ title, content });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-xl space-y-6 rounded-2xl border border-blue-900/30 bg-gradient-to-br from-blue-900/20 to-transparent p-8 backdrop-blur-md shadow-[0_0_40px_-15px_rgba(30,58,138,0.3)]"
    >
      <div>
        <label
          htmlFor="title"
          className="block text-sm font-medium text-blue-100 mb-2"
        >
          Note Title
        </label>
        <input
          type="text"
          id="title"
          placeholder="Enter a descriptive title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isSubmitting}
          className="w-full rounded-xl border border-blue-900/50 bg-black/40 px-4 py-3 text-sm text-white placeholder-slate-500 transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 disabled:opacity-50"
          required
        />
      </div>

      <div>
        <label
          htmlFor="content"
          className="block text-sm font-medium text-blue-100 mb-2"
        >
          Note Content
        </label>
        <textarea
          id="content"
          placeholder="Type at least 10 characters of content..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          disabled={isSubmitting}
          rows={6}
          className="w-full resize-none rounded-xl border border-blue-900/50 bg-black/40 px-4 py-3 text-sm text-white placeholder-slate-500 transition-all focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/30 disabled:opacity-50"
          required
        />
      </div>

      <div className="flex items-center justify-end gap-3 border-t border-blue-900/30 pt-6">
        <Link
          href="/"
          className="rounded-xl bg-white/5 border border-white/10 px-4 py-2.5 text-sm font-medium text-slate-300 transition-all hover:bg-white/10 hover:text-white"
        >
          Cancel
        </Link>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-900/20 transition-all hover:bg-blue-500 hover:shadow-blue-900/40 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Saving Note..." : "Save Note"}
        </button>
      </div>
    </form>
  );
}
