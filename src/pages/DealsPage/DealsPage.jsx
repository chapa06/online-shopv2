import { useMemo, useState } from "react";
import Hero from "../../components/Hero/Hero";
import FiltersSidebar from "../../components/FiltersSidebar/FiltersSidebar";
import CatalogToolbar from "../../components/CatalogToolbar/CatalogToolbar";
import ProductsGrid from "../../components/ProductsGrid/ProductsGrid";
import { products } from "../../components/data/products";
import "./DealsPage.css";

const DISCOUNT_PERCENT = 20;
const initialRatingFilters = { gte5: false, gte4: false, gte3: false };

function applyDiscount(price) {
  return +(price * (1 - DISCOUNT_PERCENT / 100)).toFixed(2);
}

function filterByRating(allProducts, ratingFilters) {
  const { gte5, gte4, gte3 } = ratingFilters;
  if (!gte5 && !gte4 && !gte3) return allProducts;
  return allProducts.filter(
    (p) =>
      (gte5 && p.rating >= 5) ||
      (gte4 && p.rating >= 4) ||
      (gte3 && p.rating >= 3),
  );
}

function filterByPrice(allProducts, minPrice, maxPrice) {
  const start = Math.min(minPrice, maxPrice);
  const end = Math.max(minPrice, maxPrice);
  return allProducts.filter((p) => {
    const discounted = applyDiscount(p.price);
    return discounted >= start && discounted <= end;
  });
}

function sortProducts(allProducts, sortOption) {
  const result = [...allProducts];
  if (sortOption === "name-asc")
    return result.sort((a, b) =>
      a.title.localeCompare(b.title, undefined, { sensitivity: "base" }),
    );
  if (sortOption === "name-desc")
    return result.sort((a, b) =>
      b.title.localeCompare(a.title, undefined, { sensitivity: "base" }),
    );
  if (sortOption === "price-asc")
    return result.sort((a, b) => applyDiscount(a.price) - applyDiscount(b.price));
  if (sortOption === "price-desc")
    return result.sort((a, b) => applyDiscount(b.price) - applyDiscount(a.price));
  return result.sort((a, b) =>
    a.title.localeCompare(b.title, undefined, { sensitivity: "base" }),
  );
}

function DealsPage() {
  const [ratingFilters, setRatingFilters] = useState(initialRatingFilters);
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(100);
  const [sortBy, setSortBy] = useState("name-asc");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const dealsProducts = useMemo(
    () =>
      products.map((p) => ({
        ...p,
        originalPrice: p.price,
        price: applyDiscount(p.price),
        discountPercent: DISCOUNT_PERCENT,
      })),
    [],
  );

  const productsToShow = useMemo(() => {
    let list = dealsProducts;
    list = filterByRating(list, ratingFilters);
    list = filterByPrice(list, priceMin, priceMax);
    list = sortProducts(list, sortBy);
    return list;
  }, [ratingFilters, priceMin, priceMax, sortBy, dealsProducts]);

  function handleRatingChange(filterKey, isChecked) {
    setRatingFilters((prev) => ({ ...prev, [filterKey]: isChecked }));
  }

  return (
    <>
      <Hero />
      <section className="deals">
        <div className="container deals__container">
          <FiltersSidebar
            ratingFilters={ratingFilters}
            onRatingChange={handleRatingChange}
            priceMin={priceMin}
            priceMax={priceMax}
            onPriceMinChange={setPriceMin}
            onPriceMaxChange={setPriceMax}
            isOpen={filtersOpen}
            onClose={() => setFiltersOpen(false)}
          />

          <div className="deals__content">
            <div className="deals__header">
              <h1 className="deals__title">Special Deals</h1>
              <p className="deals__subtitle">
                Save {DISCOUNT_PERCENT}% on selected items — limited time offer!
              </p>
            </div>

            <CatalogToolbar
              productsCount={productsToShow.length}
              sortBy={sortBy}
              onSortChange={setSortBy}
              onFiltersToggle={() => setFiltersOpen((prev) => !prev)}
              filtersOpen={filtersOpen}
            />

            <div className="deals__mobile-filters">
              <FiltersSidebar
                ratingFilters={ratingFilters}
                onRatingChange={handleRatingChange}
                priceMin={priceMin}
                priceMax={priceMax}
                onPriceMinChange={setPriceMin}
                onPriceMaxChange={setPriceMax}
                isOpen={filtersOpen}
                onClose={() => setFiltersOpen(false)}
              />
            </div>

            <ProductsGrid products={productsToShow} />
          </div>
        </div>
      </section>
    </>
  );
}

export default DealsPage;