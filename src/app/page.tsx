import Link from "next/link";
import {
  departments,
  journal,
  products,
  store,
} from "@/lib/content";
import ProductCard from "@/components/ProductCard";

export default function Home() {
  const featured = [
    products.find((p) => p.id === "speckled-mug")!,
    products.find((p) => p.id === "honey-hay-candle")!,
    products.find((p) => p.id === "woven-throw")!,
    products.find((p) => p.id === "vases-trio")!,
  ];
  const entry = journal[2];

  return (
    <>
      {/* Catalogue cover */}
      <section className="cover">
        <div className="container">
          <div className="cover-grid">
            <div>
              <div className="cover-meta">
                <span>{store.catalogue}</span>
                <span className="dot">·</span>
                <span>Portland, Oregon</span>
                <span className="dot">·</span>
                <span>{products.length} entries · {departments.length} departments</span>
              </div>
              <h1 className="cover-title">
                Objects for the everyday,{" "}
                <em>made the slow way.</em>
              </h1>
              <p className="cover-sub">
                A specialty home-goods store from two makers. Curated
                ceramics, small-batch skincare, and tabletop things — each
                entry thrown, cut, or whipped by hand, and numbered like the
                catalogues of the general stores we grew up on.
              </p>
              <div className="cover-ctas">
                <Link href="/shop" className="btn-solid">
                  Browse the catalogue
                </Link>
                <Link href="/visit" className="btn-under">
                  Visit the shop
                </Link>
              </div>
            </div>
            <figure className="cover-figure">
              <div className="frame">
                <img
                  src="/images/planter.jpg"
                  alt="Hands shaping a clay pot on a pottery wheel"
                  width={800}
                  height={1000}
                />
              </div>
              <figcaption>
                The studio, 6 a.m. — every entry in this catalogue starts as a
                lump of clay.
              </figcaption>
              <span className="stamp" aria-hidden="true">
                Demonstration —
                <br />
                nothing is sold here
              </span>
            </figure>
          </div>
        </div>
      </section>

      {/* Departments index */}
      <section className="section">
        <div className="container">
          <p className="label label-tomato">The index</p>
          <h2
            style={{
              fontSize: "clamp(1.9rem, 4vw, 2.8rem)",
              marginBottom: "1.6rem",
            }}
          >
            Three departments, one <em style={{ fontStyle: "italic", color: "var(--tomato)" }}>shel</em>
          </h2>
          <div className="dept-index">
            {departments.map((d) => (
              <div className="dept-row" key={d.id}>
                <span className="dept-no">
                  {d.no}
                  <br />
                  {d.range}
                </span>
                <div>
                  <h3 className="dept-name">{d.name}</h3>
                  <p className="dept-line">{d.line}</p>
                </div>
                <Link
                  href="/shop"
                  className="dept-tail"
                  aria-label={`${d.name} — browse in the shop`}
                >
                  {d.count} entries →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected entries */}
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
              <p className="label">Selected</p>
              <h2 style={{ fontSize: "clamp(1.9rem, 4vw, 2.8rem)" }}>
                From this season&rsquo;s shelf
              </h2>
            </div>
            <Link href="/shop" className="text-link">
              All {products.length} entries →
            </Link>
          </div>
          <div className="cat-grid">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* At-home band (dark) */}
      <section className="section band-dark">
        <div className="container">
          <div className="band-two">
            <figure>
              <img
                src="/images/store.jpg"
                alt="A sunlit living room with a grey sofa, a round wood table, and shelves of objects"
                loading="lazy"
              />
              <figcaption className="fig-cap">
                No. 101–303, at home in a Portland living room
              </figcaption>
            </figure>
            <div>
              <p className="label">The point of it</p>
              <h2>
                Made to be <em>used</em>, not admired.
              </h2>
              <p className="body">
                A mug earns its place by holding seven years of coffee. A
                throw earns its place by getting rucked into a corner of the
                sofa. Everything in this catalogue is chosen for what it
                survives — the dishwasher, the dog, the dog days — not for how
                it photographs on the shelf.
              </p>
              <div style={{ marginTop: "1.6rem" }}>
                <Link href="/story" className="text-link" style={{ color: "var(--tomato)" }}>
                  How we make it →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journal teaser */}
      <section className="section">
        <div className="container">
          <div className="band-two">
            <div>
              <p className="label">From the journal</p>
              <p className="entry-date">{entry.date}</p>
              <h2 style={{ fontSize: "clamp(1.7rem, 3.6vw, 2.4rem)" }}>
                {entry.title}
              </h2>
              <p className="body" style={{ marginTop: "1rem" }}>
                {entry.standfirst}
              </p>
              <div style={{ marginTop: "1.6rem" }}>
                <Link href="/journal" className="btn-under">
                  Read the journal
                </Link>
              </div>
            </div>
            <figure>
              <img src={entry.image} alt={entry.alt} loading="lazy" />
              <figcaption className="fig-cap">
                The entry that&rsquo;s on the shelf this month
              </figcaption>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}
