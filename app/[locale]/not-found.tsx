import Link from "next/link";
import { Photo } from "@/components/Photo";

/* Page 404 bilingue (les params de locale ne sont pas accessibles ici). */
export default function NotFound() {
  return (
    <section data-bar="dark" className="rdv !min-h-svh">
      <div className="photo-bg" aria-hidden="true">
        <Photo name="foret" eager />
      </div>
      <div className="wrap relative z-[1] py-24">
        <p className="display text-8xl sm:text-9xl">404</p>
        <h1 className="display mt-6 text-3xl sm:text-5xl">
          Page introuvable
          <br />
          <span lang="en">Page not found</span>
        </h1>
        <div className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-5">
          <Link href="/fr" className="btn">
            Retour à l&apos;accueil
          </Link>
          <Link href="/en" className="lk" lang="en">
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
