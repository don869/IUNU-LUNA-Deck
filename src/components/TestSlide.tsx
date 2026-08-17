export default function TestSlide() {
  return (
    <div className="flex h-screen w-screen items-center justify-center bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 text-white">
      <div className="mx-auto flex max-w-3xl flex-col items-start gap-6 px-10 text-left">
        <span className="rounded-full border border-emerald-400/40 bg-emerald-400/10 px-4 py-1 text-sm font-medium tracking-wide text-emerald-300">
          Test Slide
        </span>

        <h1 className="text-5xl font-semibold leading-tight">
          IUNU LUNA
          <span className="block text-emerald-400">What It Does</span>
        </h1>

        <p className="max-w-xl text-lg text-slate-300">
          This is a placeholder slide pushed from Claude Code to confirm the
          GitHub → Lovable pipeline is wired up correctly for this repo.
        </p>

        <div className="mt-4 grid grid-cols-3 gap-4 text-sm text-slate-400">
          <div className="rounded-lg border border-white/10 bg-white/5 px-4 py-3">
            Repo connected
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 px-4 py-3">
            Build passing
          </div>
          <div className="rounded-lg border border-white/10 bg-white/5 px-4 py-3">
            Ready for real slides
          </div>
        </div>
      </div>
    </div>
  );
}
