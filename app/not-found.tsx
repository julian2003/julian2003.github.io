import Link from "next/link";
import Header from "@/components/Header";

export default function NotFound() {
  return (
    <>
      <Header />
      <main>
        <div className="wrapx">
          <section className="shead">
            <div>
              <span className="sec"><i>404</i>Page not found</span>
              <h1 className="d">Off track</h1>
              <p>This page doesn&apos;t exist. The work is grouped by style on the home page.</p>
            </div>
          </section>
          <div style={{ marginTop: 16 }}><Link className="btn vi" href="/">Back to all work</Link></div>
        </div>
      </main>
    </>
  );
}
