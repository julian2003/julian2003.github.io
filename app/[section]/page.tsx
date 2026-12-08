import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import { count, inSection, section, sections, thumb, two } from "@/lib/data";

type Props = { params: Promise<{ section: string }> };

export function generateStaticParams() {
  return sections.map(s => ({ section: s.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const s = section((await params).section);
  return s ? { title: s.name, description: s.blurb } : {};
}

export default async function SectionPage({ params }: Props) {
  const s = section((await params).section);
  if (!s) notFound();
  const i = sections.indexOf(s), list = inSection(s.id);

  return (
    <>
      <Header current={s.id} />
      <main>
        <div className="wrapx">
          <section className="shead">
            <div>
              <Link className="up mute" href="/" style={{ fontSize: 12 }}>All work</Link>{" "}&nbsp;
              <span className="sec"><i>S{i + 1}</i>Style</span>
              <h1 className="d">{s.name}</h1>
              <p>{s.blurb}</p>
            </div>
            <div className="count"><b>{two(list.length)}</b>project{list.length === 1 ? "" : "s"}</div>
          </section>
          <nav className="tabs" aria-label="Styles">
            {sections.map(x => <Link key={x.id} href={`/${x.id}`} className={x.id === s.id ? "on" : undefined}>{x.name}</Link>)}
          </nav>
          <div className="plist">
            {list.map(p => (
              <Link className="pcard cham" key={p.id} href={`/${s.id}/${p.id}`}>
                <div className="img">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={thumb(p.images[0][0])} alt={p.images[0][1]} decoding="async" />
                </div>
                <div className="txt">
                  <span className="up mute" style={{ fontSize: 11 }}>{count(p.images.length, "image")}</span>
                  <h2 className="d">{p.title}</h2>
                  <p>{p.summary}</p>
                  <dl>{p.facts.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
