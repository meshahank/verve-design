"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import { products, store } from "@/lib/content";

export default function CartDrawer() {
  const cart = useCart();
  const [sent, setSent] = useState(false);

  if (!cart.isOpen) return null;

  const rows = cart.items
    .map((i) => {
      const p = products.find((x) => x.id === i.id);
      return p ? { ...i, product: p } : null;
    })
    .filter((r): r is NonNullable<typeof r> => r !== null);

  const sendOrder = () => {
    window.location.href = cart.orderMailto;
    setSent(true);
  };

  return (
    <div
      className="drawer-layer"
      role="dialog"
      aria-modal="true"
      aria-label="Packing slip"
    >
      <button
        type="button"
        className="drawer-scrim"
        onClick={cart.close}
        aria-label="Close slip"
      />
      <aside className="drawer-panel">
        <div className="drawer-head">
          <p className="drawer-eyebrow">
            Packing slip · {cart.count} item{cart.count === 1 ? "" : "s"}
          </p>
          <button
            type="button"
            className="drawer-close"
            onClick={cart.close}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        {rows.length === 0 ? (
          <div className="drawer-empty">
            <p className="drawer-empty-title">The slip is empty.</p>
            <p className="drawer-empty-text">
              Add entries from the catalogue — they'll wait on this slip while
              you read on.
            </p>
            <button type="button" className="btn-ink" onClick={cart.close}>
              Browse the catalogue
            </button>
          </div>
        ) : (
          <>
            <ul className="drawer-list">
              {rows.map(({ id, qty, product }) => (
                <li key={id} className="drawer-row">
                  <img
                    src={product.image}
                    alt=""
                    width={56}
                    height={70}
                    loading="lazy"
                    className="drawer-thumb"
                  />
                  <div className="drawer-row-body">
                    <p className="drawer-row-name">
                      <span className="drawer-row-no">No. {product.no}</span>{" "}
                      {product.name}
                    </p>
                    <div className="qty-row">
                      <button
                        type="button"
                        onClick={() => cart.setQty(id, qty - 1)}
                        aria-label={`One less ${product.name}`}
                      >
                        −
                      </button>
                      <span>{qty}</span>
                      <button
                        type="button"
                        onClick={() => cart.setQty(id, qty + 1)}
                        aria-label={`One more ${product.name}`}
                      >
                        +
                      </button>
                      <button
                        type="button"
                        className="drawer-remove"
                        onClick={() => cart.remove(id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <p className="drawer-row-total">${product.price * qty}</p>
                </li>
              ))}
            </ul>

            <div className="drawer-foot">
              <div className="drawer-subtotal">
                <span>Subtotal</span>
                <strong>${cart.subtotal}</strong>
              </div>
              <p className="drawer-note">{store.demoNote} The slip lives only
                in this browser.</p>
              {sent ? (
                <p className="drawer-sent">
                  Demo slip — nothing was sent. Your mail app opened with the
                  order pre-filled for {store.email}.
                </p>
              ) : null}
              <div className="drawer-actions">
                <button type="button" className="btn-ink" onClick={sendOrder}>
                  Send slip by email
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={cart.clear}
                >
                  Tear up the slip
                </button>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
