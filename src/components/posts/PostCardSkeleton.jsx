export default function PostCardSkeleton() {
  return (
    <div
      className="card-post bg-white p-8 shadow rounded-2xl space-y-4 animate-pulse"
      aria-label="Loading post"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="size-10 rounded-full bg-gray-200" />
          <div className="space-y-2">
            <div className="h-3 w-32 rounded bg-gray-200" />
            <div className="h-2.5 w-20 rounded bg-gray-200" />
          </div>
        </div>
        <div className="size-4 rounded bg-gray-200" />
      </div>

      <div className="space-y-2">
        <div className="h-3 w-full rounded bg-gray-200" />
        <div className="h-3 w-11/12 rounded bg-gray-200" />
        <div className="h-3 w-4/5 rounded bg-gray-200" />
      </div>

      <div className="-mx-8 h-96 rounded-none bg-gray-200" />

      <div className="flex justify-between">
        <div className="h-3 w-24 rounded bg-gray-200" />
        <div className="h-3 w-20 rounded bg-gray-200" />
      </div>

      <div className="-mx-8 flex justify-around border-y border-gray-100 py-4">
        <div className="h-3 w-16 rounded bg-gray-200" />
        <div className="h-3 w-20 rounded bg-gray-200" />
        <div className="h-3 w-16 rounded bg-gray-200" />
      </div>

      {[1, 2, 3].map((item) => (
        <div key={item} className="flex items-center gap-3">
          <div className="size-8 shrink-0 rounded-full bg-gray-200" />
          <div className="flex-1 space-y-2">
            <div className="h-3 w-24 rounded bg-gray-200" />
            <div className="h-3 w-full rounded bg-gray-200" />
          </div>
        </div>
      ))}
    </div>
  );
}
