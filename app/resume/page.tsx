import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import { Arrow } from "@/components/icons";
import { site } from "@/lib/data";

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume of Julian Masciarelli, 3D artist: hard-surface modeling, digital sculpting and texturing.",
};

const PDF = "/Julian_Masciarelli_3D_Artist_Resume.pdf";

const services: [string, string][] = [
  ["Hard-surface modeling", "Weapons, vehicles, props and mechanical design, clean topology."],
  ["Digital sculpting", "Collectibles, ornamental props and jewelry pieces in ZBrush."],
  ["Game-ready assets", "Low-poly within budget, UVs, bakes and PBR textures."],
  ["Print-ready models", "Sculpts and props prepped for printing and plating."],
];

const jobs: { role: string; when: string; org: string; points: string[] }[] = [
  {
    role: "Freelance 3D Environment Artist", when: "Oct – Nov 2026", org: "Mobile dance game · client under NDA · remote",
    points: [
      "Modeled the low-poly stage environment for the game's menu and gameplay screens, delivered at 4.3k tris.",
      "Textured it in Substance Painter and delivered engine-ready FBX through two client revision rounds.",
    ],
  },
  {
    role: "Founder & 3D Designer", when: "2026 – present", org: "Fronda Estudio · 3D-printed planters · Guadalajara",
    points: [
      "Designed and modeled a line of 8 planter families, each prepared for 3D printing.",
      "Produced the product photography, launched the online store and ran the brand's social campaigns.",
    ],
  },
  {
    role: "3D Modeler (internship)", when: "Apr – Jul 2026", org: "Kraken Studios · Madrid, Spain",
    points: ["Recreated environment assets and props as high-poly and decimated models, optimized for 3D printing and built to the studio's specs."],
  },
  {
    role: "3D Artist, master's portfolio", when: "2025 – 2026", org: "Voxel School · Master in Digital Sculpting · Madrid",
    points: [
      "Modeled, sculpted and textured a full environment, a stylized character and hard-surface props and weapons.",
      "Stylized assault rifle with clean topology and UVs, built for a group game project.",
    ],
  },
  {
    role: "Environment Artist, “Overdeveloped”", when: "May – Oct 2023", org: "Vancouver Film School · team game, released on itch.io",
    points: ["Modeled 15+ building assets and props and created 20+ textures for a post-apocalyptic world, reviewed by industry mentors."],
  },
];

const picks: [string, string, string][] = [
  ["environments/cuban-bar", "Cuban bar", "Stylized bar interior in 3ds Max with dozens of hand-made props, textured and lit."],
  ["characters/winged-warrior", "Winged warrior", "Sculpted in ZBrush with an ornate metal helmet, retopologized and fully textured."],
  ["hard-surface/razorwing", "XS Razorwing", "Hard-surface VTOL jet, presented in an animated showcase."],
  ["hard-surface/f1", "Formula 1 car", "Full car model: chassis, wings, suspension and wheels."],
  ["product/planters", "Planter generator", "Houdini tool for 8 printable planter families, exported ready to print."],
  ["product/wall-art", "Wall art generator", "Houdini tool for sculptural relief wall panels."],
];

const tools: [string, string][] = [
  ["Modeling", "Maya, 3ds Max, Blender, Houdini, Cinema 4D"],
  ["Sculpting", "ZBrush (desktop and iPad), Marvelous Designer"],
  ["Texturing", "Substance Painter, Substance Designer, Photoshop"],
  ["Render and engines", "Marmoset Toolbag, Unreal Engine, Unity"],
  ["3D printing", "Print-ready STL/3MF, wall-thickness and watertight checks, Bambu Studio"],
];

const education: [string, string][] = [
  ["Master, Digital Sculpting", "Voxel School, Madrid · 2025–2026"],
  ["Effects Essentials", "CG Spectrum · 2023–2024"],
  ["Game Design", "Vancouver Film School · 2022–2023"],
  ["Houdini courses", "Rebelway (sci-fi environments), Voxyde (FX)"],
];

export default function ResumePage() {
  return (
    <>
      <Header current="resume" />
      <main>
        <div className="wrapx">
          <section className="shead">
            <div>
              <Link className="up mute" href="/" style={{ fontSize: 12 }}>All work</Link>
              <h1 className="d">Resume</h1>
              <p>3D artist focused on hard-surface modeling and digital sculpting. I take a concept from blockout to a finished, textured model: game-ready props, weapons, vehicles and environments, and detailed sculpts ready for 3D printing.</p>
            </div>
            <div className="racts">
              <a className="btn or" href={PDF} download>Download PDF <Arrow /></a>
              <a className="btn ghost" href={`mailto:${site.email}`}>Email me</a>
            </div>
          </section>

          <div className="cv">
            <aside className="panel cham">
              <h2>Contact</h2>
              <dl>
                <dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd>
                <dt>Portfolio</dt><dd><a href={site.artstation}>ArtStation</a></dd>
                <dt>Location</dt><dd>Guadalajara, Mexico. Remote, US hours.</dd>
              </dl>
              <h2>Tools</h2>
              <dl>{tools.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              <h2>Education</h2>
              <dl>{education.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              <h2>Languages</h2>
              <dl>
                <dt>Spanish</dt><dd>Native</dd>
                <dt>English</dt><dd>Professional working proficiency</dd>
              </dl>
            </aside>

            <div className="cvmain">
              <section className="panel">
                <h2>What I do</h2>
                <div className="svc">
                  {services.map(([k, v]) => <div key={k}><b>{k}</b><span>{v}</span></div>)}
                </div>
              </section>

              <section className="panel">
                <h2>Experience</h2>
                <ol className="jobs">
                  {jobs.map(j => (
                    <li key={j.role}>
                      <div className="jh"><b>{j.role}</b><span>{j.when}</span></div>
                      <div className="org">{j.org}</div>
                      <ul>{j.points.map(p => <li key={p}>{p}</li>)}</ul>
                    </li>
                  ))}
                </ol>
              </section>

              <section className="panel">
                <h2>Selected projects</h2>
                <div className="picks">
                  {picks.map(([href, name, line]) => (
                    <Link key={href} href={`/${href}`}><b>{name} <Arrow /></b><span>{line}</span></Link>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
