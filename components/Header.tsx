import Link from "next/link";
import { sections, site } from "@/lib/data";
import { Arrow } from "./icons";
import Clock from "./Clock";
import LogoMark from "./LogoMark";

// `current` is the style the page belongs to, so its tab is underlined.
export default function Header({ current }: { current?: string }) {
  return (
    <header className="top">
      <div className="wrapx">
        <Link className="logo" href="/">
          <LogoMark />Masciarelli
        </Link>
        <nav aria-label="Styles">
          {sections.map(s => (
            <Link key={s.id} href={`/${s.id}`} className={s.id === current ? "on" : undefined} aria-current={s.id === current ? "page" : undefined}>
              {s.name}
            </Link>
          ))}
          <Link href="/resume" className={current === "resume" ? "on" : undefined} aria-current={current === "resume" ? "page" : undefined}>Resume</Link>
        </nav>
        <span className="clock">GDL <Clock /></span>
        <a className="btn or" href={`mailto:${site.email}`}>Email me <Arrow /></a>
      </div>
    </header>
  );
}
