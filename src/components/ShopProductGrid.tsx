import Image from "next/image";
import Link from "next/link";
import { formatPrice, shopProducts, type ShopProduct } from "@/lib/shop";

function ProductCard({ product }: { product: ShopProduct }) {
  return (
    <article className="card product">
      <Link href="/shop" className="product-body">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.imageAlt}
            width={640}
            height={800}
          />
        ) : null}
        <div className="badge-row">
          {product.isNew ? <span className="chip-tag">New</span> : null}
          {product.domain ? <span className="chip-tag">{product.domain}</span> : null}
        </div>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <p className="price">{formatPrice(product.priceCents)}</p>
      </Link>
    </article>
  );
}

export default function ShopProductGrid({ limit }: { limit?: number }) {
  const items = typeof limit === "number" ? shopProducts.slice(0, limit) : shopProducts;
  if (items.length === 0) return null;

  return (
    <div className="grid grid-3">
      {items.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}
