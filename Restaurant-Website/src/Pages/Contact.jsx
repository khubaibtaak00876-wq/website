
import "./Contact.css";

function Contact() {
  function handleSubmit(e) {
    e.preventDefault();
    alert("Thank you! Your message has been received.");
    e.target.reset();
  }

  return (
    <div className="contact-page">

      <section className="contact-banner">
        <h1>Contact Us</h1>
        <p>We Would Love To Hear From You</p>
      </section>

      <section className="container contact-section">

        <div className="text-center">
          <span>GET IN TOUCH</span>
          <h2>Contact Our Restaurant</h2>
        </div>

        <div className="row mt-5">

          <div className="col-md-5">
            <div className="contact-info">

              <h3>Contact Information</h3>

              <div className="contact-item">
                <h5>Our Location</h5>
                <p>Karachi, Pakistan</p>
              </div>

              <div className="contact-item">
                <h5>Phone Number</h5>
                <p>+92 300 1234567</p>
              </div>

              <div className="contact-item">
                <h5>Email Address</h5>
                <p>info@sartest.com</p>
              </div>

              <div className="contact-item">
                <h5>Opening Hours</h5>
                <p>Monday - Sunday: 10 AM - 11 PM</p>
              </div>

            </div>
          </div>

          <div className="col-md-7">
            <div className="contact-form">

              <h3>Send Us A Message</h3>

              <form onSubmit={handleSubmit}>

                <input
                  type="text"
                  className="form-control"
                  placeholder="Your Name"
                  required
                />

                <input
                  type="email"
                  className="form-control"
                  placeholder="Your Email"
                  required
                />

                <input
                  type="text"
                  className="form-control"
                  placeholder="Subject"
                  required
                />

                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Your Message"
                  required
                ></textarea>

                <button type="submit" className="contact-btn">
                  SEND MESSAGE
                </button>

              </form>

            </div>
          </div>

        </div>

      </section>

    </div>
  );
}

export default Contact;
