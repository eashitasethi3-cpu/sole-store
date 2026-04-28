function Hero({ onShopClick }) {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="hero-tag">✦ New Season 2026 Collection</p>
        <h1>
          Walk with <span>Confidence</span>
        </h1>
        <p>
          Chandigarh's home-grown premium footwear brand — crafted for those
          who refuse to compromise on style or comfort.
        </p>
        <div className="hero-btns">
          <button className="btn-primary" onClick={onShopClick}>
            Shop Now
          </button>
          <button className="btn-outline">View Lookbook</button>
        </div>
      </div>

      <div className="hero-stats">
        {[
          { num: "200+", label: "Styles" },
          { num: "50K+", label: "Customers" },
          { num: "4.9★", label: "Rating" },
        ].map((s) => (
          <div className="stat" key={s.label}>
            <div className="stat-num">{s.num}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Hero;
