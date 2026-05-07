import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext.jsx";
import "./ProductCard.css";
import cartIcon from "../../assets/cart.png";

function ProductCard({ product }) {
  const { addLine } = useCart();
  const { id, title, price, rating, reviews, image, originalPrice, discountPercent } = product;
  const fullStars = "★".repeat(rating);
  const emptyStars = "☆".repeat(5 - rating);
  const reviewCount =
    typeof reviews === "number" && !Number.isInteger(reviews)
      ? Math.round(reviews)
      : reviews;
  const hasDiscount = originalPrice !== undefined;

  function handleAddToCartClick() {
    addLine(product);
  }

  return (
    <div className="product-card">
      <div className="product-card__image-wrapper">
        {/* Link только на картинку и бейдж */}
        <Link to={`/product/${id}`} className="product-card__image-link">
          <img src={image} alt={title} className="product-card__image" />
          {hasDiscount ? (
            <div className="product-card__price-badge product-card__price-badge--deal">
              <span className="product-card__old-price">${originalPrice.toFixed(2)}</span>
              <span className="product-card__deal-price">${price.toFixed(2)}</span>
            </div>
          ) : (
            <div className="product-card__price-badge">${price.toFixed(2)}</div>
          )}
          {hasDiscount && (
            <div className="product-card__discount-tag">-{discountPercent}%</div>
          )}
        </Link>

        {/* Оверлей с кнопкой — вне Link */}
        <div className="product-card__overlay" aria-hidden="true">
          <div className="product-card__overlay-box">
            <h3 className="product-card__overlay-title">{title}</h3>
            <div className="product-card__overlay-rating">
              <span className="product-card__stars product-card__stars--filled">
                {fullStars}
              </span>
              <span className="product-card__stars product-card__stars--empty">
                {emptyStars}
              </span>
              <span className="product-card__reviews">({reviewCount})</span>
            </div>
            <div className="product-card__overlay-footer">
              {hasDiscount ? (
                <div className="product-card__overlay-prices">
                  <span className="product-card__overlay-old-price">${originalPrice.toFixed(2)}</span>
                  <span className="product-card__overlay-price product-card__overlay-price--deal">
                    ${price.toFixed(2)}
                  </span>
                </div>
              ) : (
                <span className="product-card__overlay-price">
                  ${price.toFixed(2)}
                </span>
              )}
              <button
                type="button"
                className="product-card__cart-btn"
                onClick={handleAddToCartClick}
                aria-label={`Add ${title} to cart`}
              >
                <img
                  src={cartIcon}
                  alt=""
                  className="product-card__cart-icon"
                />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="product-card__body">
        <Link to={`/product/${id}`} className="product-card__title-link">
          <h3 className="product-card__title">{title}</h3>
        </Link>
        {hasDiscount && (
          <div className="product-card__body-prices">
            <span className="product-card__body-old-price">${originalPrice.toFixed(2)}</span>
            <span className="product-card__body-deal-price">${price.toFixed(2)}</span>
          </div>
        )}
        <div className="product-card__rating">
          <span className="product-card__stars product-card__stars--filled">
            {fullStars}
          </span>
          <span className="product-card__stars product-card__stars--empty">
            {emptyStars}
          </span>
          <span className="product-card__reviews">({reviewCount})</span>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
