import Link from "next/link";
import { store } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <p className="footer-wordmark">
              Morrow <span className="amp">&amp;</span> Co.
            </p>
            <p className="footer-tag">
              A specialty home-goods store from two makers — curated ceramics,
              small-batch skincare, and tabletop objects, made the slow way.
            </p>
            <p className="footer-stamp">
              Demonstration store — nothing is charged, sent, or shipped.
            </p>
          </div>

          <div>
            <h3 className="footer-head">Catalogue</h3>
            <ul>
              <li>
                <Link href="/shop">Shop — all entries</Link>
              </li>
              <li>
                <Link href="/story">Our story</Link>
              </li>
              <li>
                <Link href="/visit">Visit the shop</Link>
              </li>
              <li>
                <Link href="/journal">Journal</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-head">The shop</h3>
            <ul className="footer-plain">
              <li>{store.address[0]}</li>
              <li>{store.address[1]}</li>
              <li>Wed – Sun · 10 am – 5 pm</li>
              <li>
                <a href={`mailto:${store.email}`}>{store.email}</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer-head">Notes by email</h3>
            <p className="footer-plain">
              New drops, studio news, and maker stories. No clutter, ever — and
              on this demo site, no newsletter is actually sent.
            </p>
          </div>
        </div>

        <div className="footer-bar">
          <p>© 2026 Morrow &amp; Co. — a demonstration store.</p>
          <div className="footer-links">
            <Link href="/visit">Shipping &amp; Returns</Link>
            <Link href="/story">Our Story</Link>
            <Link href="/shop">Shop</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
