import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import { asset, inSection, project, projects, section, sections, two } from "@/lib/data";

type Props = { params: Promise<{ section: string; project: string }> };

export function generateStaticParams() {
  return projects.map(p => ({ section: p.section, project: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = project((await params).project);
  return p ? { title: p.title, description: p.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { section: sid, project: pid } = await params;
  const p = project(pid), s = section(sid);
  if (!p || !s || p.section !== s.id) notFound();

  // Next project in this style, or the first project of the next style when this is the only one.
  const list = inSection(s.id);
  let nx = list[(list.indexOf(p) + 1) % list.length], nxLabel = `Next in ${s.name}`;
  if (nx === p) {
    const ns = sections[(sections.indexOf(s) + 1) % sections.length];
    nx = inSection(ns.id)[0];
    nxLabel = `Next: ${ns.name}`;
  }

  return (
    <>
      <Header current={s.id} />
      <main>
        <div className="wrapx">
          <section className="phead">
            <div>
              <Link className="up mute" href={`/${s.id}`} style={{ fontSize: 12 }}>{s.name}</Link>
              <h1 className="d">{p.title}</h1>
              <p>{p.summary}</p>
            </div>
            <dl>
              {p.facts.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}
              <div><dt>Images</dt><dd>{two(p.images.length)}</dd></div>
            </dl>
          </section>
          <div className={p.portrait ? "gal tall" : "gal"}>
            {p.images.map(([f, c], k) => (
              <figure id={`v${k + 1}`} key={f}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(f)} alt={c} loading={k === 0 ? "eager" : "lazy"} />
                <figcaption><span>{c}</span><span className="mute">{two(k + 1)} / {two(p.images.length)}</span></figcaption>
              </figure>
            ))}
          </div>
          <Link className="next cham" href={`/${nx.section}/${nx.id}`}>
            <span className="up" style={{ fontSize: 12 }}>{nxLabel}</span>
            <span className="d">{nx.title}</span>
          </Link>
        </div>
      </main>
    </>
  );
}
