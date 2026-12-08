import Link from "next/link";
import Header from "@/components/Header";
import HeroCanvas from "@/components/HeroCanvas";
import { Arrow, serviceIcons } from "@/components/icons";
import { asset, count, inSection, project, projects, sections, services, site, tools } from "@/lib/data";

const Sec = ({ n, children }: { n: number; children: React.ReactNode }) => (
  <span className="sec"><i>S{n}</i>{children}</span>
);

// The hard-surface tile shows the dropship so the F1 doesn't appear twice on the page.
const tileCover = (id: string, cover: string) => (id === "hard-surface" ? "ship.jpg" : cover);

export default function Home() {
  const f1 = project("f1")!;
  const ranked = [...sections].sort((a, b) => inSection(b.id).length - inSection(a.id).length);

  return (
    <>
      <Header />
      <main>
        <div className="wrapx">
          <section className="namebar">
            <h1 className="d">{site.name}</h1>
            <div className="meta">3D artist<br />Guadalajara, MX<br /><span style={{ color: "var(--orange)" }}>Open for freelance</span></div>
          </section>

          <section className="hero">
            <div className="stage cham">
              <HeroCanvas views={[
                { name: "Textured", src: asset("f1_hero.jpg"), label: `Textured render of the ${f1.title}`, backdrop: "light" },
                { name: "Clay", src: asset("f1_clay.jpg"), label: `Clay render of the ${f1.title}`, backdrop: "dark" },
                { name: "Wireframe", src: asset("f1_wire.jpg"), label: `Wireframe of the ${f1.title}`, backdrop: "dark" },
              ]} />
              <Link className="ro tr" href="/hard-surface/f1">Featured<br />F1 concept car</Link>
            </div>
            <div className="info panel">
              <Sec n={1}>Featured build</Sec>
              <h2 className="d">{f1.title}</h2>
              <p>{f1.summary}</p>
              <dl className="spec">{f1.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              <div className="acts">
                <Link className="btn vi" href="/hard-surface/f1">See the F1 build <Arrow /></Link>
                <a className="btn ghost" href="#styles">Browse by style</a>
              </div>
            </div>
          </section>

          <section className="make panel">
            <Sec n={2}>What I make</Sec>
            {services.map(([h, p], i) => <div className="it" key={h}>{serviceIcons[i]}<h3>{h}</h3><p>{p}</p></div>)}
          </section>

          <section id="styles">
            <div className="hd">
              <div><Sec n={3}>Work by style</Sec><h2 className="d">Pick a style</h2></div>
              <span className="up mute" style={{ fontSize: 12 }}>{projects.length} projects in {sections.length} styles</span>
            </div>
            <div className="tiles">
              {sections.map(s => (
                <Link className="tile" key={s.id} href={`/${s.id}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={asset(tileCover(s.id, s.cover))} alt="" />
                  <span className="lab"><b>{s.name}</b><small>{count(inSection(s.id).length)}</small></span>
                </Link>
              ))}
            </div>
          </section>

          <section className="duo">
            <div className="dark cham">
              <Sec n={4}>Contact</Sec>
              <h2 className="d">Have a model to build?</h2>
              <p>Send a concept, a sketch or a reference, where the model will be used and your deadline. I&apos;ll reply with a plan and a price.</p>
              <div className="acts">
                <a className="btn or" href={`mailto:${site.email}`}>Email me <Arrow /></a>
                <a className="btn ghost" href={site.artstation}>ArtStation</a>
              </div>
            </div>
            <div className="panel">
              <Sec n={5}>Portfolio index</Sec>
              <div className="tower" style={{ marginTop: 16 }}>
                {ranked.map((s, i) => (
                  <Link key={s.id} href={`/${s.id}`}><span className="pos">{i + 1}</span><span>{s.name}</span><span className="gapv">{count(inSection(s.id).length)}</span></Link>
                ))}
              </div>
              <span className="avail">Taking new projects</span>
            </div>
          </section>

          <section className="tools panel" aria-label="Software">
            <Sec n={6}>Built with</Sec>
            {tools.map(t => <b key={t}>{t}</b>)}
          </section>
        </div>
      </main>
    </>
  );
}
