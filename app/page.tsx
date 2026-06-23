import { Hero } from "./components/Hero";
import { LinkButton } from "./components/LinkButton";
import { SocialRow } from "./components/SocialRow";
import { activeLinks, site } from "./lib/site";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col items-center px-5 py-12 sm:py-16">
      <Hero />

      <nav className="mt-9 flex w-full flex-col gap-3" aria-label="Enlaces">
        {activeLinks.map((link) => (
          <LinkButton key={link.label} link={link} />
        ))}
      </nav>

      <div className="mt-9">
        <SocialRow />
      </div>

      <footer className="mt-10 text-center text-xs text-ink-700/50">
        <p>{site.contact.address}</p>
        <p className="mt-1">
          © {new Date().getFullYear()} {site.name}
        </p>
      </footer>
    </main>
  );
}
