import { useState } from "react";

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setSubmitted(true);
  };

  return (
    <div className="page-wrapper">
      <section className="about-hero">
        <p className="hero-tag">✦ Get In Touch</p>
        <h1>We're Right Here in <span>Chandigarh</span></h1>
        <p>Have a question about an order, a product, or just want to say hello? Walk into our store or drop us a message — we're always around.</p>
      </section>

      <section className="section">
        <div className="contact-layout">
          <div className="contact-info">
            {[
              { icon: "📍", label: "Address", value: "SCO 142, Sector 17, Chandigarh 160017, India" },
              { icon: "📞", label: "Phone", value: "+91 98765 43210" },
              { icon: "✉️", label: "Email", value: "hello@stryde.in" },
              { icon: "🕐", label: "Hours", value: "Mon–Sat, 10am – 8pm IST" },
            ].map((item) => (
              <div className="contact-info-item" key={item.label}>
                <span className="contact-icon">{item.icon}</span>
                <div>
                  <p className="contact-info-label">{item.label}</p>
                  <p className="contact-info-value">{item.value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="contact-form-wrap">
            {submitted ? (
              <div className="success-msg">
                <div className="success-icon">✓</div>
                <h3>Message Sent!</h3>
                <p>Thanks for reaching out. We'll get back to you within 24 hours.</p>
                <button className="btn-primary" onClick={() => { setSubmitted(false); setForm({ name: "", email: "", subject: "", message: "" }); }}>
                  Send Another
                </button>
              </div>
            ) : (
              <div className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label>Name</label>
                    <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" className="form-input" />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input name="email" value={form.email} onChange={handleChange} placeholder="your@email.com" className="form-input" />
                  </div>
                </div>
                <div className="form-group">
                  <label>Subject</label>
                  <input name="subject" value={form.subject} onChange={handleChange} placeholder="What's this about?" className="form-input" />
                </div>
                <div className="form-group">
                  <label>Message</label>
                  <textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell us more..." className="form-input form-textarea" rows={5} />
                </div>
                <button className="btn-primary" onClick={handleSubmit}>
                  Send Message
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
