import Link from "next/link";

/* Page 404 bilingue (les params de locale ne sont pas accessibles ici). */
export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center px-4 py-20">
      <div className="text-center">
        <p className="font-display text-gradient-brand text-7xl font-bold">404</p>
        <h1 className="font-display mt-4 text-2xl font-bold text-navy-800 dark:text-white">
          Page introuvable · Page not found
        </h1>
        <p className="mt-3 text-navy-600 dark:text-navy-100/80">
          La page que vous recherchez n&apos;existe pas ou a été déplacée.
          <br />
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Link
            href="/fr"
            className="gradient-brand rounded-full px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Retour à l&apos;accueil
          </Link>
          <Link
            href="/en"
            className="rounded-full border border-navy-200 px-6 py-3 text-sm font-semibold text-navy-700 transition hover:border-blue-500 hover:text-blue-500 dark:border-navy-600 dark:text-navy-100"
          >
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
