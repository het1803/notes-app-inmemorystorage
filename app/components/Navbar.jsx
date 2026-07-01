import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-800 bg-black backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold tracking-tight text-white transition-opacity hover:opacity-90"
        >
          <span>
            <h1>Notes App</h1>
          </span>
        </Link>
        <Link
          href="/create"
          className="inline-flex items-center justify-center rounded-xl border border-white bg-transparent px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-white hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-95"
        >
          + New Note
        </Link>
      </div>
    </nav>
  );
}
