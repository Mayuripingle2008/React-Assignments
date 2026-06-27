function Flavours() {
  const flavours = [
    {
      name: "Chocolate Bliss",
      image:
        "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=500",
      price: 99,
    },
    {
      name: "Strawberry Crush",
      image:
        "https://images.unsplash.com/photo-1567206563064-6f60f40a2b57?w=500",
      price: 109,
    },
    {
      name: "Vanilla Dream",
      image:
        "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=500",
      price: 89,
    },
  {
  name: "Belgian Chocolate",
  image:
    "https://images.unsplash.com/photo-1560008581-09826d1de69e?w=500",
  price: 129,
},
    {
      name: "Butterscotch Sundae",
      image:
        "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500",
      price: 129,
    },
    {
      name: "Oreo Special",
      image:
        "https://images.unsplash.com/photo-1488900128323-21503983a07e?w=500",
      price: 139,
    },
    {
      name: "Black Currant",
      image:
        "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?w=500",
      price: 149,
    },
    {
      name: "Kesar Pista",
      image:
        "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=500",
      price: 159,
    },
  ];

  return (
    <section className="flavours">
      <h2>🍦 Our Popular Flavours</h2>

      <div className="flavour-grid">
        {flavours.map((item, index) => (
          <div className="flavour-card" key={index}>
            <img src={item.image} alt={item.name} />

            <div className="flavour-content">
              <h3>{item.name}</h3>

              <p className="rating">⭐ 4.8 Rating</p>

              <p className="price">₹{item.price}</p>

              <button>Order Now</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Flavours;