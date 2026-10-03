import { useState } from "react";
import { useNavigate } from "react-router-dom";

const emptyForm = { firstName: "", lastName: "", phone: "", email: "", message: "" };

function Contact() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(emptyForm);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previousData) => ({ ...previousData, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log("Contact form submitted:", formData);
    setFormData(emptyForm);
    navigate("/");
  };

  return (
    <section className="page contact-page">
      <h1>Contact Me</h1>
      <div className="contact-grid">
        <div className="contact-info-panel">
          <h2>Get In Touch</h2>
          <p><strong>Email:</strong> vaanchap2906@gmail.com</p>
          <p><strong>Phone:</strong> 647-218-9286</p>
          <p><strong>Location:</strong> Toronto, ON, Canada</p>
          <p><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/vaanchapandey/" target="_blank" rel="noopener noreferrer">linkedin.com/in/vaanchapandey</a></p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <label htmlFor="firstName">First Name</label>
            <input id="firstName" name="firstName" type="text" value={formData.firstName} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <label htmlFor="lastName">Last Name</label>
            <input id="lastName" name="lastName" type="text" value={formData.lastName} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <label htmlFor="phone">Contact Number</label>
            <input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} />
          </div>
          <div className="form-row">
            <label htmlFor="email">Email Address</label>
            <input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" rows="5" value={formData.message} onChange={handleChange} required />
          </div>

          <button type="submit" className="btn btn-primary">Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;