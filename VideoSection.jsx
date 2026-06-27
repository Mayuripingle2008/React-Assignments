import video from "../assets/videos/video.mp4";

function VideoSection() {
  return (
    <section className="video-section">

      <div className="video-content">
        <h2>🍦 Experience the Magic of Mayuri Ice Cream</h2>

        <p>
          Discover the rich taste of our handcrafted ice creams made with
          premium ingredients. Every scoop is prepared with love, freshness,
          and unique flavours to make every moment special.
        </p>

        <button className="video-btn">
          🍨 Visit Our Store
        </button>
      </div>

      <div className="video-box">
        <video
          controls
          autoPlay
          muted
          loop
        >
          <source src={video} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

    </section>
  );
}

export default VideoSection;