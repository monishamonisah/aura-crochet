import { useState } from 'react'
import './App.css'

function App() {
  const [cart, setCart] = useState(0)

  const products = [
    {
      name: 'Handmade Crochet Bag',
      price: 599,
      image: '/product/home-page.png'
    },
    {
      name: 'Crochet Flower Bouquet',
      price: 299,
      image: '/product/product-list.png'
    },
    {
      name: 'Crochet Teddy Doll',
      price: 499,
      image: '/product/product-detail.png'
    }
  ]

  return (
    <>
      {/* Header */}
      <header className="header">
        <h1>Aura Crochet 🧶</h1>

        <nav>
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a href="#cart">Cart 🛒 ({cart})</a>
        </nav>
      </header>

      {/* Home Section */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <h2>A Little Joy in Every Stitch.</h2>

          <p>
            Beautiful handmade crochet products made with love.
          </p>

          <a href="#products" className="shop-button">
            Shop Now
          </a>
        </div>
      </section>

      {/* Categories */}
      <section className="categories">
        <h2>Our Categories</h2>

        <div className="category-list">
          <div>👜 Crochet Bags</div>
          <div>🌸 Crochet Flowers</div>
          <div>🧸 Crochet Dolls</div>
          <div>🔑 Keychains</div>
        </div>
      </section>

      {/* Products */}
      <section className="products" id="products">
        <h2>Featured Products</h2>

        <div className="product-list">
          {products.map((product, index) => (
            <div className="product-card" key={index}>
              <img src={product.image} alt={product.name} />

              <h3>{product.name}</h3>

              <p>₹{product.price}</p>

              <button onClick={() => setCart(cart + 1)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Shopping Cart */}
      <section className="cart-section" id="cart">
        <h2>My Shopping Cart 🛒</h2>

        {cart === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <p>You have {cart} item(s) in your cart.</p>
        )}
      </section>

      {/* About */}
      <section className="about" id="about">
        <h2>About Aura Crochet</h2>

        <p>
          We create beautiful handmade crochet products
          with creativity, care and love.
          Every stitch tells a story!
        </p>
      </section>

      {/* Footer */}
      <footer id="contact">
        <h2>Aura Crochet 🧶</h2>

        <p>Handmade with Love ❤️</p>

        <p>© 2026 Aura Crochet. All Rights Reserved.</p>
      </footer>
    </>
  )
}

export default App
