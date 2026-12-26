import { notFound } from "next/navigation";

/** Toute adresse inconnue affiche la page 404 du site (../not-found.tsx) au lieu de celle de Next.js. */
export default function UnknownPage() {
  notFound();
}
