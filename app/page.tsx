export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-zinc-100 px-6">
      <section className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-600">
          Tailwind check
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-900">
          Styles are loading
        </h1>
        <p className="mt-3 text-base leading-7 text-zinc-600">
          This card uses Tailwind for layout, color, spacing, and type. If it
          sits centered on a gray page, with a white rounded card and a green
          label, the setup is working.
        </p>
        <div className="mt-6 flex gap-2">
          <span className="rounded-full bg-emerald-600 px-3 py-1 text-sm font-medium text-white">
            Working
          </span>
          <span className="rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-700">
            Tailwind v4
          </span>
        </div>
      </section>
    </main>
  );
}
