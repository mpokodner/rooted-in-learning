import Image from "next/image";
import Link from "next/link";
import { formatPrice, shopProducts, type ShopProduct } from "@/lib/shop";
import AddToCartButton from "@/components/shop/AddToCartButton";
import { isShopOpen, SHOP_OPENS_LABEL } from "@/lib/commerce";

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
      {product.productId ? (
        <div className="product-foot">
          <AddToCartButton
            product={{
              id: product.productId,
              name: product.name,
              price: product.priceCents,
              gradeLabel: product.gradeLabel,
            }}
            shopOpen={isShopOpen()}
            opensLabel={SHOP_OPENS_LABEL}
          />
        </div>
      ) : null}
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
