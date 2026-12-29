import Link from "next/link";
import { journal, products, store } from "@/lib/content";
import ProductCard from "@/components/ProductCard";

export default function Journal() {
  return (
    <>
      <header className="pagehead">
        <div className="container">
          <p className="label label-tomato">No. 04 · Journal</p>
          <h1>
            Notes from <em>the studio</em>
          </h1>
          <p className="standfirst">
            Three entries on the shelf: what takes a month to make, how the
            light does the selling, and why a candle behaves like a
            subscription.
          </p>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          {journal.map((entry, i) => (
            <article className="journal-entry" key={entry.id}>
              <span className="journal-no">No. {i + 1}</span>
              <div className="entry-body">
                <p className="entry-date">{entry.date}</p>
                <h2>{entry.title}</h2>
                <p className="entry-stand">{entry.standfirst}</p>
                <p>{entry.body}</p>
                <figure className="entry-fig">
                  <img src={entry.image} alt={entry.alt} loading="lazy" />
                </figure>
                <p className="entry-note">{entry.note}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section" style={{ background: "var(--cream-2)" }}>
        <div className="container">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "baseline",
              gap: "1rem",
              flexWrap: "wrap",
              marginBottom: "1.8rem",
            }}
          >
            <div>
              <p className="label">While you&rsquo;re here</p>
              <h2 style={{ fontSize: "clamp(1.9rem, 4vw, 2.8rem)" }}>
                The entries the notes describe
              </h2>
            </div>
            <Link href="/shop" className="text-link">
              Full catalogue →
            </Link>
          </div>
          <div className="cat-grid">
            {[
              products.find((p) => p.id === "sandalwood-soap")!,
              products.find((p) => p.id === "facial-oil")!,
              products.find((p) => p.id === "honey-hay-candle")!,
              products.find((p) => p.id === "woven-throw")!,
            ].map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          <p className="note" style={{ marginTop: "2rem" }}>
            {store.demoNote}
          </p>
        </div>
      </section>
    </>
  );
}
