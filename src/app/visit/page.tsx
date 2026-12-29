import { store } from "@/lib/content";
import VisitForm from "@/components/VisitForm";

export default function Visit() {
  return (
    <>
      <header className="pagehead">
        <div className="container">
          <p className="label label-tomato">No. 03 · Visit</p>
          <h1>
            The shop on <em>Hilltop Lane</em>
          </h1>
          <p className="standfirst">
            A room in a house on a quiet street — walk in when the kettle is
            on. The shelf is exactly the catalogue; if a number is missing,
            it has sold out and is waiting for the next firing.
          </p>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="visit-grid">
            <div className="store-card">
              <div className="sc-block">
                <p className="label">Where</p>
                <address>
                  {store.address[0]}
                  <br />
                  {store.address[1]}
                </address>
              </div>

              <div className="sc-block">
                <p className="label">When</p>
                <div>
                  {store.hours.map((h) => (
                    <div className="hours-row" key={h.days}>
                      <span>{h.days}</span>
                      <span className="time">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="sc-block">
                <p className="label">Write</p>
                <p>
                  <a href={`mailto:${store.email}`}>{store.email}</a>
                  <br />
                  <span className="note" style={{ display: "block" }}>
                    Demonstration address — the slip and the forms on this
                    site don&rsquo;t send anything.
                  </span>
                </p>
              </div>
            </div>

            <div>
              <div className="contact-block">
                <p className="label">Shipping &amp; returns</p>
                <div className="shipping">
                  <p>
                    <strong>Orders ship in three to five days</strong> from
                    Portland, Oregon — wrapped in paper, padded with
                    offcuts, and posted with tracking. Inside the US: flat
                    $6, free over $75. We ship internationally, and the
                    rates are quoted before you send the slip.
                  </p>
                  <p style={{ marginTop: "0.9rem" }}>
                    <strong>Unhappy with a number?</strong> Bring it back
                    within thirty days for a swap or your money back.
                    Ceramics that arrived cracked are on us — send a photo
                    with the slip and we&rsquo;ll replace the piece, no
                    ceremony.
                  </p>
                </div>
              </div>

              <div className="contact-block">
                <p className="label">Write a note</p>
                <p style={{ color: "var(--ink-60)", fontSize: "0.95rem", marginBottom: "1rem" }}>
                  A question about an entry, a wholesale ask, or just to say
                  the mugs held up — the kettle&rsquo;s always on.
                </p>
                <VisitForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
