import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="container-shell">
      <section className="panel mx-auto max-w-xl p-8 text-center">
        <h1 className="text-3xl font-bold">Mission Not Found</h1>
        <p className="mt-3 text-slate-300">The requested mission does not exist or failed to load.</p>
        <Link href="/dashboard" className="btn-primary mt-6 inline-block">
          Return to Dashboard
        </Link>
      </section>
    </main>
  );
}

