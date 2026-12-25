import type { Product } from "@/data/products";
import ProductPhoto from "./ProductPhoto";

const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  trailingZeroDisplay: "stripIfInteger",
});

export default function ProductCard({ product, eager }: { product: Product; eager: boolean }) {
  return (
    <article className="product-card">
      {product.image && <ProductPhoto image={product.image} name={`${product.name} (item ${product.id})`} eager={eager} />}
      <div className="product-copy">
        <span className="product-number">Item {String(product.id).padStart(2, "0")}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <div className="product-rate">
          <strong>{inr.format(product.rateInr)}</strong>
          {product.unit && <span> / {product.unit}</span>}
        </div>
      </div>
    </article>
  );
}
