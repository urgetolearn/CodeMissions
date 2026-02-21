import Link from "next/link";

export default function Header() {
  return (
    <header className="container-shell">
      <div className="panel flex items-center justify-between px-5 py-4">
        <Link href="/" className="font-semibold tracking-wide">
          Code<span className="text-cyan-300">Missions</span>
        </Link>
        <nav className="flex items-center gap-3 text-sm">
          <Link href="/dashboard" className="chip">
            Missions
          </Link>
          <Link href="/dashboard" className="chip">
            Progress
          </Link>
        </nav>
      </div>
    </header>
  );
}

