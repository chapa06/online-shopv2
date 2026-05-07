import { useMemo } from "react";
import { Link } from "react-router-dom";
import { products } from "../../components/data/products";
import "./CategoriesPage.css";

const categoryDescriptions = {
  "Travel & Carriers":
    "Comfortable carriers and travel gear for pets on the go.",
  "Toys & Scratchers":
    "Playful toys and scratching posts to keep your pet entertained.",
  "Beds & Furniture": "Cozy beds and stylish furniture for your furry friend.",
  "Bowls & Feeders": "Durable bowls and feeders for every meal.",
  "Leashers & Collars": "Stylish leashes and collars for daily walks.",
};

function getCategories(productsList) {
  const map = new Map();

  productsList.forEach((p) => {
    if (!map.has(p.category)) {
      map.set(p.category, {
        name: p.category,
        count: 0,
        image: p.image,
      });
    }
    map.get(p.category).count += 1;
  });

  return Array.from(map.values());
}

function CategoriesPage() {
  const categories = useMemo(() => getCategories(products), []);

  return (
    <div className="page page--categories">
      {/* Hero section */}
      <section className="categories-hero">
        <div className="container">
          <div className="categories-hero__content">
            <h1 className="categories-hero__title">Shop by Category</h1>
            <p className="categories-hero__text">
              Find exactly what your pet needs — browse our curated categories
            </p>
          </div>
        </div>
      </section>

      {/* Categories grid */}
      <section className="categories-section">
        <div className="container">
          <div className="categories-grid">
            {categories.map((category) => (
              <Link
                key={category.name}
                to="/"
                className="category-card"
              >
                <div className="category-card__image-wrapper">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="category-card__image"
                  />

                  {/* Badge — visible by default, hides on hover like price badge */}
                  <div className="category-card__badge">
                    {category.count} {category.count === 1 ? "item" : "items"}
                  </div>
                </div>

                {/* Body — always visible */}
                <div className="category-card__body">
                  <h3 className="category-card__title">{category.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default CategoriesPage;