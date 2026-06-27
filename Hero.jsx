import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-left">
        <span className="hero-tag">
          🍦 Premium Ice Cream Parlour
        </span>

        <h1>
          Taste The
          <span> Sweetest </span>
          Moments
        </h1>

        <p>
          Enjoy handcrafted ice creams, sundaes, shakes and desserts
          made with fresh ingredients and lots of love.
        </p>

        <div className="hero-buttons">
          <Link to="/menu">
            <button className="order-btn">
              🍦 Order Now
            </button>
          </Link>

          <Link to="/menu">
            <button className="menu-btn">
              📖 View Menu
            </button>
          </Link>

          <div className="rating-card">
            ⭐ 4.9 Rating
            <br />
            5000+ Happy Customers
          </div>
        </div>
      </div>

      <div className="hero-right">
        <img
          src="https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=900"
          alt="Ice Cream"
        />
      </div>
    </section>
  );
}

export default Hero;