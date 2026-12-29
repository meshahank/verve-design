"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart";
import { departments, type Product } from "@/lib/content";

export default function ProductCard({ product }: { product: Product }) {
  const cart = useCart();
  const [justAdded, setJustAdded] = useState(false);

  const dept = departments.find((d) => d.id === product.dept);

  const onAdd = () => {
    cart.add(product.id);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <article className="cat-card">
      <div className="cat-card-top">
        <span className="cat-no">No. {product.no}</span>
        <span className="cat-price">${product.price}</span>
      </div>
      <div className="cat-img">
        <img
          src={product.image}
          alt={product.alt}
          loading="lazy"
          width={600}
          height={750}
        />
      </div>
      <div className="cat-card-body">
        <h3 className="cat-name">{product.name}</h3>
        <p className="cat-material">
          {product.material}
          {dept ? ` · ${dept.name}` : ""}
        </p>
        <p className="cat-blurb">{product.blurb}</p>
        <button
          type="button"
          className="add-btn"
          onClick={onAdd}
          aria-label={`Add ${product.name} to the slip`}
        >
          {justAdded ? "On the slip ✓" : cart.has(product.id) ? "Add another +" : "Add to slip +"}
        </button>
      </div>
    </article>
  );
}
