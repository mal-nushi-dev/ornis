export default function Loading() {
  return (
    <main className="mx-auto flex w-full max-w-110 animate-pulse flex-col gap-6.25 px-5">
      <div className="h-8 w-32 bg-sage/30" />
      <div className="h-4 w-20 bg-sage/20" />
      <div className="aspect-400/328 w-full bg-sage/20" />
      <div className="h-4 w-1/3 bg-sage/20" />
      <div className="h-16 w-2/3 bg-sage/20" />
      <div className="h-24 w-full bg-sage/10" />
      <div className="h-40 w-full bg-sage/20" />
      <div className="flex flex-col gap-2.5">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-48 w-full bg-sage/20" />
        ))}
      </div>
    </main>
  );
}
