function BestSeller() {
  const products = [
    "Chocolate Bliss",
    "Mango Delight",
    "Oreo Sundae",
    "Strawberry Crush",
  ];

  return (
    <section className="best-seller">
      <h2>🍨 Best Sellers</h2>

      <div className="product-grid">
        {products.map((item, index) => (
          <div className="product-card" key={index}>
            <h3>{item}</h3>
            <p>Customer Favorite</p>
            <button>Order Now</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default BestSeller;