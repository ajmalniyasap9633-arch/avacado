import { useState } from "react";

export function ProductCard({ product, onAdd }) {
  const [quantity, setQuantity] = useState(1);

  function increaseQuantity() {
    setQuantity(quantity + 1);
  }

  function decreaseQuantity() {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  }

  return (
    <article className="product-card">

      <div className="product-image">
        {product.image}
      </div>

      <div className="product-info">

        <p className="product-category">
          {product.category}
        </p>

        <h3>
          {product.name}
        </h3>

        <p className="product-description">
          {product.description}
        </p>

        <div className="product-bottom">

          <div>
            <span className="product-price">
              ₹{product.price}
            </span>

            <span className="product-unit">
              / {product.unit}
            </span>
          </div>

          <div className="product-quantity-control">

            <button
              type="button"
              className="quantity-button"
              onClick={decreaseQuantity}
            >
              −
            </button>

            <span className="quantity-value">
              {quantity}
            </span>

            <button
              type="button"
              className="quantity-button"
              onClick={increaseQuantity}
            >
              +
            </button>

          </div>

        </div>

        <button
          type="button"
          className="add-button"
          onClick={() => onAdd(product, quantity)}
        >
          Add to cart
        </button>

      </div>

    </article>
  );
}