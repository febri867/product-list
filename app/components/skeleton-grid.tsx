export default function SkeletonGrid() {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <li key={i} className="animate-pulse rounded-2xl bg-white p-4 shadow-sm">
          <div className="h-40 rounded-lg bg-zinc-200" />
          <div className="mt-4 h-4 w-3/4 rounded bg-zinc-200" />
          <div className="mt-2 h-4 w-1/2 rounded bg-zinc-200" />
        </li>
      ))}
    </ul>
  )
}
