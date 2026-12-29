import Link from "next/link";

export default function Story() {
  return (
    <>
      <header className="pagehead">
        <div className="container">
          <p className="label label-tomato">No. 02 · Story</p>
          <h1>
            Two makers, <em>one table</em>
          </h1>
          <p className="standfirst">
            Morrow &amp; Co. was born from two makers, a shared table, and a
            belief that objects should hold warmth.
          </p>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="story-hero">
            <div>
              <p className="lead">
                We started in a small Portland studio, focused on how everyday
                items — a mug, a bar of soap, a serving board — change the feel
                of a home.
              </p>
              <div className="story-text" style={{ marginTop: "1.2rem" }}>
                <p>
                  The two of us split the work by temperament rather than by
                  title: one throws and glazes, the other cuts, whips, and
                  cures. But nothing leaves the studio that hasn&rsquo;t
                  passed both hands — the potter checks the soap, the soap
                  maker loads the kiln. It slows us down. It&rsquo;s the
                  whole point.
                </p>
                <p>
                  We believe in the slow way: choosing materials carefully,
                  making in small batches, and finishing every piece by hand.
                  A batch of mugs takes eleven days from cone to glaze; a bar
                  of soap takes six weeks on the rack before it&rsquo;s
                  anything but a promise. The catalogue is numbered the way
                  general stores used to number their shelves, because a
                  number on a product is a promise that it was counted, not
                  just made.
                </p>
              </div>
            </div>
            <figure>
              <img
                src="/images/makers.jpg"
                alt="The two makers working a kitchen table together, ceramics laid out in front of them"
              />
              <figcaption className="fig-cap">
                The table, mid-batch — both pairs of hands required.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section" style={{ background: "var(--cream-2)" }}>
        <div className="container">
          <div className="story-figure">
            <figure>
              <img
                src="/images/planter.jpg"
                alt="Hands pulling a pot up on the wheel, clay streaked across the fingers"
              />
              <figcaption className="fig-cap">
                The wheel, 6 a.m. — the day every entry in the catalogue
                starts.
              </figcaption>
            </figure>
            <div>
              <p className="label">What we hold to</p>
              <ol className="principles" style={{ marginTop: "1.4rem" }}>
                <li>
                  <div>
                    <h3>Named materials</h3>
                    <p>
                      Stoneware from one deposit, wax from one grove, cotton
                      from one mill. If we can&rsquo;t name it, it doesn&rsquo;t
                      go on the shelf.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Small, or not at all</h3>
                    <p>
                      A kiln load of twelve is our ceiling. What sells out
                      stays out until the next firing — we don&rsquo;t rush a
                      glaze to fill a shelf.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Finished by hand</h3>
                    <p>
                      Every rim wiped, every bar cut, every board sanded — by
                      a person, not a machine, on the last pass.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Honest by default</h3>
                    <p>
                      This site is a demonstration. The slip, the email links
                      and the forms don&rsquo;t charge or send anything.
                    </p>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ textAlign: "center" }}>
          <p className="label">Next</p>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.8rem, 3.6vw, 2.7rem)",
              fontStyle: "italic",
              margin: "0.6rem 0 1.4rem",
            }}
          >
            Come stand at the shelf
          </p>
          <div>
            <Link href="/visit" className="text-link">
              Visit the shop →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
