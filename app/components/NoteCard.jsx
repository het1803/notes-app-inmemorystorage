import Link from "next/link";

export default function NoteCard({ note, onDelete }) {
  const formattedDate = new Date(note.createdAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="flex h-64 flex-col justify-between rounded-2xl border border-blue-900/30 bg-gradient-to-br from-blue-900/20 to-transparent backdrop-blur-sm p-6 shadow-[0_0_15px_rgba(59,130,246,0.1)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-700/50 hover:shadow-[0_0_25px_rgba(59,130,246,0.2)]">
      <div>
        <h3
          className="line-clamp-1 text-lg font-bold text-white"
          title={note.title}
        >
          {note.title}
        </h3>
        <p className="mt-1 text-xs font-medium text-blue-200/50">
          {formattedDate}
        </p>

        <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-slate-300 font-light">
          {note.content}
        </p>
      </div>

      <div className="mt-4 flex items-center justify-end gap-2 border-t border-blue-900/30 pt-4">
        <Link
          href={`/edit/${note.id}`}
          className="rounded-xl bg-white/5 px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
        >
          Edit
        </Link>

        <button
          onClick={() => onDelete(note.id)}
          className="rounded-xl border border-rose-900/50 bg-rose-950/20 px-3.5 py-2 text-xs font-medium text-rose-400 transition-colors hover:bg-rose-900/40 hover:text-rose-300"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
