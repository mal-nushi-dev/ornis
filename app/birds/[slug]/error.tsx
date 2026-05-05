"use client";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="mx-auto flex w-full max-w-110 flex-col items-center gap-6 px-5 py-20">
      <p className="font-fraunces text-2xl text-forest">Something went wrong</p>
      <button
        onClick={reset}
        className="text-xs font-bold text-olive underline hover:text-gold"
      >
        Try again
      </button>
    </main>
  );
}
