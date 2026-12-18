import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CollectionProduct } from "@/data/collectionProducts";

interface ProductCardProps {
  product: CollectionProduct;
}

export default function ProductCard({
  product,
}: ProductCardProps) {
  return (
    <article className="roselle-collection-card">

      {/* PRODUCT IMAGE */}

      <div className="roselle-collection-card-image">

        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
        />

      </div>

      {/* PRODUCT INFORMATION */}

      <div className="roselle-collection-card-content">

        <h2>{product.name}</h2>

        <p>{product.description}</p>

        {/* PRICE AND ENQUIRY BUTTON */}

        <div className="roselle-collection-card-bottom">

          <span className="roselle-collection-price">
            ₹ {product.price.toLocaleString("en-IN")}
          </span>

          <Link
            href={`/contact?product=${encodeURIComponent(product.name)}`}
            className="roselle-collection-cart-button"
            aria-label={`Enquire about ${product.name}`}
          >
            Enquire Now

            <ArrowRight
              size={14}
              strokeWidth={1.5}
            />

          </Link>

        </div>

      </div>

    </article>
  );
}