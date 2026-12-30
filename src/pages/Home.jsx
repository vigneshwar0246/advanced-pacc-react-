
import React, { useState } from "react";

const products = [
  {
    id: 1,
    name: "Chrono Silver",
    category: "Men",
    price: 4999,
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=85",
    description: "Classic silver stainless steel watch",
  },
  {
    id: 2,
    name: "Midnight Black",
    category: "Men",
    price: 5999,
    image:
      "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85",
    description: "Bold black dial with premium finish",
  },
  {
    id: 3,
    name: "Rose Elegance",
    category: "Women",
    price: 3999,
    image:
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=900&q=85",
    description: "Rose gold design with elegant details",
  },
  {
    id: 4,
    name: "Royal Blue",
    category: "Men",
    price: 6499,
    image:
      "https://images.unsplash.com/photo-1539874754764-5a96559165b0?auto=format&fit=crop&w=900&q=85",
    description: "Blue dial with sophisticated styling",
  },
  {
    id: 5,
    name: "Minimal Pearl",
    category: "Women",
    price: 4499,
    image:
      "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=900&q=85",
    description: "Minimal design for everyday elegance",
  },
  {
    id: 6,
    name: "Steel Edge",
    category: "Unisex",
    price: 5499,
    image:
      "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?auto=format&fit=crop&w=900&q=85",
    description: "Modern stainless steel statement watch",
  },
];

function Home() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cart, setCart] = useState([]);

  const categories = ["All", "Men", "Women", "Unisex"];

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        );

  function addToCart(product) {
    setCart((previousCart) => {
      const existingItem = previousCart.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...product, quantity: 1 }];
    });
  }

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <main className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-label">THE 7MINS COLLECTION</span>

          <h1>
            TIMELESS
            <br />
            <span>BY DESIGN.</span>
          </h1>

          <p>
            Discover watches that define your style.
            Precision craftsmanship meets modern luxury.
          </p>

          <a href="#collection" className="hero-button">
            EXPLORE COLLECTION
          </a>

          <div className="hero-stats">
            <div>
              <strong>01</strong>
              <span>TIMELESS DESIGN</span>
            </div>

            <div>
              <strong>02</strong>
              <span>PREMIUM FINISH</span>
            </div>

            <div>
              <strong>03</strong>
              <span>EVERYDAY LUXURY</span>
            </div>
          </div>
        </div>

        <div className="hero-image">
          <img
            src={products[0].image}
            alt="Premium 7MINS silver watch"
          />
          <div className="hero-image-caption">
            <span>THE SIGNATURE SERIES</span>
            <span>7MINS / 001</span>
          </div>
        </div>
      </section>

      {/* Collection Section */}
      <section className="collection-section" id="collection">
        <div className="collection-heading">
          <div>
            <span className="section-eyebrow">OUR COLLECTION</span>
            <h2>Find your <span>perfect time.</span></h2>
          </div>

          <div className="cart-summary">
            <span className="cart-icon">🛍</span>
            <span>{cartCount} ITEMS</span>
          </div>
        </div>

        {/* Category Filter */}
        <div className="category-filters">
          {categories.map((category) => (
            <button
              key={category}
              className={
                selectedCategory === category
                  ? "category-button active"
                  : "category-button"
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Cards */}
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image-container">
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-image"
                  loading="lazy"
                />

                <span className="product-tag">7MINS EXCLUSIVE</span>

                <button
                  className="quick-add"
                  onClick={() => addToCart(product)}
                >
                  + ADD TO CART
                </button>
              </div>

              <div className="product-info">
                <div className="product-category">
                  {product.category} COLLECTION
                </div>

                <h3>{product.name}</h3>

                <p>{product.description}</p>

                <div className="product-bottom">
                  <strong>
                    ₹{product.price.toLocaleString("en-IN")}
                  </strong>

                  <button
                    className="product-add-button"
                    onClick={() => addToCart(product)}
                  >
                    ADD +
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Brand Banner */}
      <section className="brand-banner">
        <div>
          <span className="section-eyebrow">THE 7MINS PHILOSOPHY</span>
          <h2>
            Every second.
            <br />
            <span>Every detail.</span>
          </h2>
        </div>

        <p>
          A watch is more than an instrument of time.
          It is an expression of identity, confidence,
          and timeless style.
        </p>
      </section>

      {/* Cart Section */}
      {cart.length > 0 && (
        <section className="cart-section">
          <div className="cart-heading">
            <div>
              <span className="section-eyebrow">YOUR SELECTION</span>
              <h2>Your shopping cart</h2>
            </div>

            <button
              className="clear-cart"
              onClick={() => setCart([])}
            >
              CLEAR CART
            </button>
          </div>

          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.name} />

                <div className="cart-item-details">
                  <h3>{item.name}</h3>
                  <p>Quantity: {item.quantity}</p>
                </div>

                <strong>
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </strong>

                <button
                  className="remove-item"
                  onClick={() =>
                    setCart((previousCart) =>
                      previousCart.filter(
                        (cartItem) => cartItem.id !== item.id
                      )
                    )
                  }
                >
                  REMOVE
                </button>
              </div>
            ))}
          </div>

          <div className="cart-total">
            <span>TOTAL</span>
            <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
          </div>
        </section>
      )}
    </main>
  );
}

export default Home;


