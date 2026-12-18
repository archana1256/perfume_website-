"use client";

import { useState } from "react";

import ProductCard from "@/components/product/ProductCard";
import { collectionProducts } from "@/data/collectionProducts";

import CollectionFilters, {
  type CollectionFilter,
} from "./CollectionFilters";

export default function CollectionCatalog() {
  const [activeFilter, setActiveFilter] =
    useState<CollectionFilter>("All Collections");

  const filteredProducts = collectionProducts.filter(
    (product) => {
      if (activeFilter === "All Collections") {
        return true;
      }

      if (activeFilter === "Limited Edition") {
        return product.limited;
      }

      return product.category === activeFilter;
    }
  );

  return (
    <section
      id="fragrance-catalog"
      className="roselle-collection-catalog"
    >
      <div className="roselle-collection-container">

        <CollectionFilters
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />

        <div className="roselle-collection-grid">

          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

        {filteredProducts.length === 0 && (
          <div className="roselle-collection-empty">
            <h2>No fragrances found</h2>

            <p>
              Explore another fragrance collection.
            </p>

            <button
              type="button"
              onClick={() =>
                setActiveFilter("All Collections")
              }
              className="roselle-collection-outline-button"
            >
              View All Collections
            </button>
          </div>
        )}

      </div>
    </section>
  );
}