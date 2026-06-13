export default function DashboardLoader() {
  return (
    <div className="flex min-h-screen bg-[#09090b]">
      {/* Blank sidebar spacer mock */}
      <div className="hidden sm:block w-20 lg:w-64 border-r border-zinc-800/40 bg-zinc-950" />
      
      {/* Grid Match Shell */}
      <div className="flex-1 p-4 sm:p-6 md:p-10 lg:p-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[220px]">
        <div className="lg:col-span-2 bg-zinc-900/40 animate-pulse rounded-3xl border border-zinc-800/50" />
        <div className="bg-zinc-900/40 animate-pulse rounded-3xl border border-zinc-800/50" />
        <div className="bg-zinc-900/40 animate-pulse rounded-3xl border border-zinc-800/50" />
        <div className="bg-zinc-900/40 animate-pulse rounded-3xl border border-zinc-800/50" />
        <div className="lg:col-span-3 bg-zinc-900/40 animate-pulse rounded-3xl border border-zinc-800/50" />
      </div>
    </div>
  );
}