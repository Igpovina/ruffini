import type { Metadata } from "next";
import Link from "next/link";
import { site } from "../lib/site";

export const metadata: Metadata = {
  title: `Menú — ${site.name}`,
  description: "Nuestras empanadas, pizzas y más.",
};

/**
 * Menu page — currently a scaffold with opening hours. Drop the real product
 * list into `categories` (or wire it to a CMS) when it's ready.
 */
const categories: { name: string; items: { name: string; price?: string }[] }[] =
  [
    // Example shape — fill in when the menu is final:
    // { name: "Empanadas", items: [{ name: "Carne", price: "$1.200" }] },
  ];

export default function MenuPage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-5 py-12 sm:py-16">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-1 text-sm font-semibold text-crust-500 hover:text-crust-600"
      >
        <span aria-hidden>←</span> Volver
      </Link>

      <h1 className="text-2xl font-extrabold text-ink-900">Menú</h1>
      <p className="mt-1 text-sm text-ink-700/60">{site.tagline}</p>

      {categories.length === 0 ? (
        <div className="mt-8 rounded-2xl bg-white/70 p-6 text-center ring-1 ring-crust-500/15">
          <p className="font-semibold text-ink-800">Menú en preparación 👨‍🍳</p>
          <p className="mt-1 text-sm text-ink-700/60">
            Mientras tanto, escribinos por WhatsApp y te contamos las
            variedades del día.
          </p>
          <a
            href={site.links.find((l) => l.icon === "whatsapp")?.href ?? "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex rounded-xl bg-crust-500 px-5 py-2.5 font-semibold text-cream-50 transition hover:bg-crust-600"
          >
            Escribir por WhatsApp
          </a>
        </div>
      ) : (
        <div className="mt-8 space-y-8">
          {categories.map((cat) => (
            <section key={cat.name}>
              <h2 className="text-lg font-bold text-crust-600">{cat.name}</h2>
              <ul className="mt-3 divide-y divide-crust-500/10">
                {cat.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-baseline justify-between gap-4 py-2.5"
                  >
                    <span className="text-ink-800">{item.name}</span>
                    {item.price && (
                      <span className="font-semibold text-ink-900">
                        {item.price}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      <section className="mt-10">
        <h2 className="text-lg font-bold text-crust-600">Horarios</h2>
        <ul className="mt-3 space-y-1.5">
          {site.hours.map((h) => (
            <li
              key={h.days}
              className="flex justify-between text-sm text-ink-800"
            >
              <span>{h.days}</span>
              <span className="text-ink-700/70">{h.time}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
