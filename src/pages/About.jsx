function About() {
  return (
    <div className="page-wrapper">
      <section className="about-hero">
        <p className="hero-tag">✦ Our Story</p>
        <h1>Born from the Streets of <span>Chandigarh</span></h1>
        <p>Founded in 2022 in the heart of Chandigarh, STRYDE was built for people who take their style seriously. We believe the right pair of shoes changes everything — from the way you walk to the way you feel.</p>
      </section>

      <section className="section">
        <div className="about-stats">
          {[
            { num: "2022", label: "Founded" },
            { num: "200+", label: "Styles" },
            { num: "50K+", label: "Happy Customers" },
            { num: "15+", label: "Cities" },
          ].map((s) => (
            <div className="about-stat" key={s.label}>
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2 className="section-title">What We <span>Stand For</span></h2>
        </div>
        <div className="values-grid">
          {[
            { icon: "🎯", title: "Precision Craftsmanship", desc: "Every pair is constructed with obsessive attention to detail — from the stitching to the sole." },
            { icon: "🌿", title: "Sustainable Materials", desc: "We source responsibly, using recycled components and eco-conscious suppliers wherever possible." },
            { icon: "⚡", title: "Performance First", desc: "Our designs are tested on real terrain before they ever reach a shelf. Form follows function." },
            { icon: "🤝", title: "Customer Promise", desc: "If you're not completely satisfied, we'll make it right. No questions asked, ever." },
          ].map((v) => (
            <div className="value-card" key={v.title}>
              <div className="value-icon">{v.icon}</div>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2 className="section-title">The <span>Team</span></h2>
        </div>
        <div className="team-grid">
          {[
            { name: "Aryan Mehta", role: "Founder & CEO", emoji: "👨‍💼" },
            { name: "Priya Sharma", role: "Head of Design", emoji: "👩‍🎨" },
            { name: "Rohan Das", role: "Lead Engineer", emoji: "👨‍🔧" },
          ].map((m) => (
            <div className="team-card" key={m.name}>
              <div className="team-avatar">{m.emoji}</div>
              <h3>{m.name}</h3>
              <p>{m.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default About;
