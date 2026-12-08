export function SkeletonGrid({ count = 4 }: { count?: number }) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading items"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="border border-[#E3E1DC] bg-white p-5 space-y-4">
          <div className="aspect-[4/3] bg-[#F7F6F3]" />
          <div className="h-5 w-3/4 bg-[#F7F6F3]" />
          <div className="h-4 w-full bg-[#F7F6F3]" />
          <div className="h-10 w-1/2 bg-[#F7F6F3]" />
        </div>
      ))}
    </div>
  );
}
