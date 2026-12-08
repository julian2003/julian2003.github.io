import Link from "next/link";
import { projects, sections, site } from "@/lib/data";
import { Arrow } from "./icons";
import Clock from "./Clock";

const featured: [string, string][] = [
  ["hard-surface/f1", "Formula 1 car"],
  ["environments/cuban-bar", "Cuban bar"],
  ["characters/winged-warrior", "Winged warrior"],
  ["hard-surface/razorwing", "XS Razorwing"],
];

export default function Footer() {
  return (
    <footer>
      <div className="wrapx foot">
        <div>
          <div className="big">Guadalajara, MX</div>
          <span>Local time <Clock style={{ color: "#fff", fontWeight: 500 }} /> · UTC−6</span>
        </div>
        <div>
          <h4>Work</h4>
          {sections.map(s => <Link key={s.id} href={`/${s.id}`}>{s.name}</Link>)}
        </div>
        <div>
          <h4>Featured</h4>
          {featured.map(([href, label]) => <Link key={href} href={`/${href}`}>{label}</Link>)}
        </div>
        <div>
          <h4>Contact</h4>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={site.artstation}>ArtStation</a>
          <Link href="/resume">Resume</Link>
        </div>
      </div>
      <div className="timing">
        <span className="live">Open for freelance</span>
        <span className="fill">{site.name} · {projects.length} projects in {sections.length} styles</span>
        <a className="go" href={`mailto:${site.email}`}>Send a brief <Arrow /></a>
      </div>
    </footer>
  );
}
