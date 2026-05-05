export default function Loading() {
  return (
    <main className="mx-auto flex w-full max-w-110 animate-pulse flex-col gap-6.25 px-5">
      <div className="h-8 w-32 bg-sage/30" />
      <div className="h-14 w-3/4 bg-sage/20" />
      <div className="aspect-400/328 w-full bg-sage/20" />
      <div className="h-4 w-1/2 bg-sage/20" />
      <div className="h-16 w-2/3 bg-sage/20" />
      <div className="h-24 w-full bg-sage/10" />
      <div className="h-6 w-1/3 bg-sage/20" />
      {[0, 1, 2].map((i) => (
        <div key={i} className="aspect-video w-full bg-sage/20" />
      ))}
    </main>
  );
}
