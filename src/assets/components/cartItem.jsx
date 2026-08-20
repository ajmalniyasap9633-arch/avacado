export function CartItem({ item , onRemove}) {

  return (
    <article className="cart-item">

      {/* Product image */}

      <div className="cart-item-image">
        {item.image}
      </div>


      {/* Product information */}

      <div className="cart-item-info">

        <p className="cart-item-category">
          {item.category}
        </p>

        <h2>
          {item.name}
        </h2>

        <p className="cart-item-price">
          ₹{item.price} / {item.unit}
        </p>

        <p className="cart-item-quantity">
          Quantity: {item.quantity}
        </p>

      </div>


      {/* Product total */}

      <div className="cart-item-total">
        ₹{item.price * item.quantity}
        <button
  className="remove-button"
  onClick={() => onRemove(item.id)}
>
  Remove
</button>
      </div>

    </article>
  );
}