function Map() {
  return (
    <section className="map-section">

      <h1>📍 Visit Our Store</h1>

      <div className="location-card">

        <h3>🍦 Mayuri Ice Cream Parlour</h3>

        <p>
          MG Road, Pune,
          Maharashtra - 411001
        </p>

        <p>📞 +91 9876543210</p>

        <p>🕒 Open Daily: 10 AM - 11 PM</p>

        <a
          href="https://maps.google.com/?q=MG+Road+Pune"
          target="_blank"
          rel="noreferrer"
        >
          <button className="direction-btn">
            📍 Get Directions
          </button>
        </a>

      </div>

      <div className="map-container">

        <iframe
          title="Mayuri Ice Cream Location"
          src="https://maps.google.com/maps?q=MG%20Road%20Pune&t=&z=13&ie=UTF8&iwloc=&output=embed"
          width="100%"
          height="450"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>

      </div>

    </section>
  );
}

export default Map;