import "./Cart.css";
import { useNavigate } from "react-router-dom";
import { CartItem } from "../components/cartItem";


export function Cart({ cart, onBack,onRemove }) {
const navigate=useNavigate()
  // Calculate subtotal
  const subtotal = cart.reduce(
    (total, item) => {
      return total + item.price * item.quantity;
    },
    0
  );


  // Delivery charge
  const delivery = cart.length > 0 ? 40 : 0;


  // Final total
  const total = subtotal + delivery;


  return (

    <main className="cart-page">

      {/* =========================
          HEADER
      ========================= */}

      <header className="cart-header">

        <div>

       <button
  className="back-button"
  onClick={() => navigate("/")}
>
  <span className="back-arrow">&lt;</span>
  Back to Home
</button>


          <h1>
            Your Cart
          </h1>

        </div>


        <p>
          {cart.length} products
        </p>

      </header>


      {/* =========================
          CART CONTENT
      ========================= */}

      {cart.length === 0 ? (

        <section className="empty-cart">

          <div className="empty-cart-icon">
            🛒
          </div>


          <h2>
            Your cart is empty
          </h2>


          <p>
            Add some fresh groceries to get started.
          </p>


          <button
            className="shop-button"
            onClick={()=>navigate("/")}
          >
            Start Shopping
          </button>

        </section>

      ) : (

        <section className="cart-content">


          {/* =========================
              CART ITEMS
          ========================= */}

          <div className="cart-items">

            {cart.map((item) => (

              <CartItem
                key={item.id}
                item={item}
                onRemove={onRemove}
              />

            ))}

          </div>


          {/* =========================
              ORDER SUMMARY
          ========================= */}

          <aside className="order-summary">

            <h2>
              Order Summary
            </h2>


            <div className="summary-row">

              <span>
                Subtotal
              </span>

              <span>
                ₹{subtotal}
              </span>

            </div>


            <div className="summary-row">

              <span>
                Delivery
              </span>

              <span>
                ₹{delivery}
              </span>

            </div>


            <div className="summary-divider"></div>


            <div className="summary-total">

              <span>
                Total
              </span>

              <strong>
                ₹{total}
              </strong>

            </div>


            <button className="place-order-button">
              Place Order
            </button>

          </aside>

        </section>

      )}

    </main>

  );
}