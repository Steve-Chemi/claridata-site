"use client";

import { useState } from "react";
import type { Dictionary } from "@/lib/i18n";

const inputCls =
  "w-full rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-sm text-navy-800 placeholder:text-navy-300 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-navy-600 dark:bg-navy-900 dark:text-white dark:placeholder:text-navy-400";
const labelCls =
  "mb-1.5 block text-sm font-medium text-navy-700 dark:text-navy-100";

export function ContactForm({ dict }: { dict: Dictionary }) {
  const f = dict.contactPage.form;
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");

  // Soumission gérée par Netlify Forms (site hébergé sur Netlify) — les
  // notifications par email vers contact@claridata.fr se configurent dans
  // le tableau de bord Netlify (Project configuration > Forms > Notifications).
  // Le formulaire est déclaré à part dans public/__forms.html : avec le
  // runtime Next.js de Netlify (@netlify/plugin-nextjs@5), les pages ne sont
  // plus garanties totalement statiques au moment du build, donc Netlify ne
  // peut pas scanner ce composant directement pour détecter le formulaire.
  // Voir https://opennext.js.org/netlify/forms
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    const body = new URLSearchParams(new FormData(e.currentTarget) as unknown as Record<string, string>).toString();
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-blue-500/30 bg-blue-500/5 p-8 text-center dark:border-cyan-400/30 dark:bg-cyan-400/5"
      >
        <p className="text-lg font-semibold text-navy-800 dark:text-white">
          {f.success}
        </p>
      </div>
    );
  }

  const req = (label: string) => (
    <>
      {label}{" "}
      <span className="text-magenta-500" aria-hidden="true">
        *
      </span>
      <span className="sr-only">({f.required})</span>
    </>
  );

  return (
    <form name="contact" onSubmit={handleSubmit} noValidate={false}>
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden">
        <label>
          Ne pas remplir si vous êtes humain : <input name="bot-field" />
        </label>
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className={labelCls}>
            {req(f.name)}
          </label>
          <input id="name" name="name" required autoComplete="name" className={inputCls} />
        </div>
        <div>
          <label htmlFor="company" className={labelCls}>
            {req(f.company)}
          </label>
          <input id="company" name="company" required autoComplete="organization" className={inputCls} />
        </div>
        <div>
          <label htmlFor="email" className={labelCls}>
            {req(f.email)}
          </label>
          <input id="email" name="email" type="email" required autoComplete="email" className={inputCls} />
        </div>
        <div>
          <label htmlFor="phone" className={labelCls}>
            {req(f.phone)}
          </label>
          <input id="phone" name="phone" type="tel" required autoComplete="tel" className={inputCls} />
        </div>
      </div>

      <fieldset className="mt-8">
        <legend className="mb-4 text-sm font-semibold uppercase tracking-wider text-navy-400 dark:text-navy-300">
          {f.optionalSection}
        </legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="role" className={labelCls}>
              {f.role}
            </label>
            <input id="role" name="role" autoComplete="organization-title" className={inputCls} />
          </div>
          <div>
            <label htmlFor="sector" className={labelCls}>
              {f.sector}
            </label>
            <input id="sector" name="sector" className={inputCls} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="needType" className={labelCls}>
              {f.needType}
            </label>
            <select id="needType" name="needType" className={inputCls} defaultValue="">
              <option value="" />
              {f.needOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="description" className={labelCls}>
              {f.description}
            </label>
            <textarea id="description" name="description" rows={5} className={inputCls} />
          </div>
          <div>
            <label htmlFor="deadline" className={labelCls}>
              {f.deadline}
            </label>
            <input id="deadline" name="deadline" className={inputCls} />
          </div>
          <div>
            <label htmlFor="orgSize" className={labelCls}>
              {f.orgSize}
            </label>
            <input id="orgSize" name="orgSize" className={inputCls} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="budget" className={labelCls}>
              {f.budget}
            </label>
            <input id="budget" name="budget" className={inputCls} />
          </div>
        </div>
      </fieldset>

      <p className="mt-6 text-xs leading-relaxed text-navy-400 dark:text-navy-300">
        {f.privacy}
      </p>

      {status === "error" && (
        <p role="alert" className="mt-4 text-sm font-medium text-red-600 dark:text-red-400">
          {f.error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="gradient-brand mt-6 w-full rounded-full px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 transition hover:opacity-90 disabled:opacity-60 sm:w-auto"
      >
        {status === "submitting" ? f.submitting : f.submit}
      </button>
    </form>
  );
}
