"use client";

import { useState } from "react";
import { departments, products, store } from "@/lib/content";
import ProductCard from "@/components/ProductCard";

export default function Shop() {
  const [active, setActive] = useState<string | null>(null);

  const shown = active ? products.filter((p) => p.dept === active) : products;

  const activeDept = active
    ? departments.find((d) => d.id === active)
    : null;

  return (
    <>
      <header className="pagehead">
        <div className="container">
          <p className="label label-tomato">
            {store.catalogue} · the whole shelf
          </p>
          <h1>
            Eleven entries, <em>three departments</em>
          </h1>
          <p className="standfirst">
            Everything on this shelf is made in small runs and numbered. When
            a number sells out it stays out until the next firing — the
            catalogue doesn&rsquo;t chase the shelf.
          </p>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="filter-row" role="group" aria-label="Filter by department">
            <button
              type="button"
              className="filter-btn"
              aria-pressed={!active}
              onClick={() => setActive(null)}
            >
              All entries<span className="filter-count">{products.length}</span>
            </button>
            {departments.map((d) => (
              <button
                key={d.id}
                type="button"
                className="filter-btn"
                aria-pressed={active === d.id}
                onClick={() => setActive(active === d.id ? null : d.id)}
              >
                {d.name}
                <span className="filter-count">{d.count}</span>
              </button>
            ))}
          </div>

          {activeDept ? (
            <div>
              <div className="dept-divider">
                <span>
                  {activeDept.no} — {activeDept.name} · {activeDept.range}
                </span>
              </div>
              <p className="note" style={{ margin: "0.6rem 0 1.6rem" }}>
                {activeDept.line}
              </p>
            </div>
          ) : null}

          <div className="cat-grid">
            {shown.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          <p className="note" style={{ marginTop: "2.4rem" }}>
            Prices in USD. {store.demoNote} Adding entries to the slip — and
            sending the slip by email — don&rsquo;t charge or ship anything;
            the slip is kept only in this browser.
          </p>
        </div>
      </section>
    </>
  );
}
