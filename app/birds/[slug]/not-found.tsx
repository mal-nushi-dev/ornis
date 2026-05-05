import Link from "next/link";
import { Branding } from "../../components/branding";
import { Footer } from "../../components/footer";

export default function NotFound() {
  return (
    <main className="mx-auto flex w-full max-w-110 flex-col gap-6.25 px-5">
      <Branding />
      <div className="flex flex-col items-center gap-4 py-16">
        <p className="font-fraunces text-2xl text-forest">Bird not found</p>
        <Link
          href="/"
          className="text-xs font-bold text-olive underline hover:text-gold focus:outline-none focus:ring-2 focus:ring-gold"
        >
          Back to Gallery
        </Link>
      </div>
      <Footer />
    </main>
  );
}
