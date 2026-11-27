import { useState } from "react";
import { useNavigate } from "react-router-dom";

const emptyForm = { firstname: "", lastname: "", phone: "", email: "", message: "" };

function Contact() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(emptyForm);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previousData) => ({ ...previousData, [name]: value }));
  };

  const [errorMessage, setErrorMessage] = useState("");

  // Saves the message through the backend API (POST /api/contacts), then
  // clears the form and redirects to the Home page.
  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage("");
    try {
      const response = await fetch("/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Could not send your message");
      }
      setFormData(emptyForm);
      navigate("/");
    } catch (error) {
      setErrorMessage(error.message);
    }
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
            <label htmlFor="firstname">First Name</label>
            <input id="firstname" name="firstname" type="text" value={formData.firstname} onChange={handleChange} required />
          </div>
          <div className="form-row">
            <label htmlFor="lastname">Last Name</label>
            <input id="lastname" name="lastname" type="text" value={formData.lastname} onChange={handleChange} required />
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

          {errorMessage && <p className="form-error" role="alert">{errorMessage}</p>}
          <button type="submit" className="btn btn-primary">Send Message</button>
        </form>
      </div>
    </section>
  );
}

export default Contact;