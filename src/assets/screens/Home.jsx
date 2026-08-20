import "./Home.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import FreshCart from "../images/logo.svg";
import products from "../data/product.json";
import { useRef } from "react";

import { ProductCard } from "../components/ProductCard";


export function Home({ cart, setCart }) {
    const productsRef = useRef(null);
    const navigate = useNavigate();
    const [searchItem, setSearchItem] = useState("")
    function handelAdd(product, quantity) {

        const existingItem = cart.find(
            (item) => item.id === product.id
        );
        if (existingItem) {
            const updatecart = cart.map((item) => {
                if (item.id === product.id) {
                    return {
                        ...item,
                        quantity: item.quantity + quantity
                    };
                }
                return item;
            });
            setCart(updatecart);
        } else {
            const cartItem = {
                ...product,
                quantity: quantity
            };
            setCart([
                ...cart,
                cartItem
            ]);

        }
    }

    const filteredProducts = products.filter((product) => {
        return product.name.toLocaleLowerCase().includes(searchItem.toLocaleLowerCase())
    })

    return (

        <main className="home-page">

            {/* =========================
          HEADER
      ========================= */}

            <header className="home-header">

                <div className="logo-container">

                    <img
                        src={FreshCart}
                        alt="FreshCart"
                        className="logo"
                        onClick={() => navigate("/")}
                    />

                </div>


                <div className="search-container">

                    <input
                        type="text"
                        placeholder="Search groceries..."
                        className="search-input"
                        value={searchItem}
                        onChange={(event) => {
                            setSearchItem(event.target.value)
                        }}
                    />

                    <button className="search-button">
                        Search
                    </button>

                </div>


                <button
                    className="cart-button"
                    onClick={() => navigate("/cart")}

                >

                    🛒

                    <span className="cart-count">
                        {cart.length}
                    </span>

                </button>

            </header>


            {/* =========================
          HERO
      ========================= */}

            <section className="hero">

                <div className="hero-content">

                    <p className="hero-small-text">
                        Fresh groceries delivered
                    </p>


                    <h1>
                        Everything you need,
                        <br />
                        delivered fresh.
                    </h1>


                    <p className="hero-description">
                        Shop fresh fruits, vegetables, dairy products
                        and everyday essentials.
                    </p>


                    <button className="shop-button"

onClick={() => {

        productsRef.current?.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }}
                    >
                        Shop now
                    </button>

                </div>

            </section>


            {/* =========================
          PRODUCTS
      ========================= */}

            <section id="product" className="products-section"   ref={productsRef}>

                <div className="section-header">

                    <div>

                        <p className="section-label">
                            OUR PRODUCTS
                        </p>


                        <h2>
                            Fresh groceries
                        </h2>

                    </div>


                    <p className="product-count">
                        {filteredProducts.length} products
                    </p>

                </div>


                <div className="products-grid">

                    {filteredProducts.map((product) => (

                        <ProductCard
                            key={product.id}
                            product={product}
                            onAdd={handelAdd}
                        />

                    ))}

                </div>

            </section>

        </main>
    );

}

