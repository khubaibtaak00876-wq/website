
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="sar-footer">

      <div className="container">
        <div className="row">

          <div className="col-lg-4 col-md-6 mb-4">
            <h2 className="footer-logo">
              SAR <span>TEST</span>
            </h2>

            <p>
              Welcome to SAR TEST Restaurant.
              Enjoy delicious food, amazing taste
              and unforgettable dining experiences.
            </p>
          </div>

          <div className="col-lg-2 col-md-6 mb-4">
            <h4>Quick Links</h4>

            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/menu">Menu</Link></li>
              <li><Link to="/gallery">Gallery</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6 mb-4">
            <h4>Opening Hours</h4>
            <p>Monday - Friday: 10 AM - 11 PM</p>
            <p>Saturday - Sunday: 12 PM - 12 AM</p>
          </div>

          <div className="col-lg-3 col-md-6 mb-4">
            <h4>Contact Us</h4>
            <p>Location: Karachi, Pakistan</p>
            <p>Phone: +92 300 1234567</p>
            <p>Email: info@sartest.com</p>
          </div>

        </div>

        <hr />

        <div className="footer-bottom">
          <p>
            © 2026 SAR TEST Restaurant.
            All Rights Reserved.
          </p>
        </div>

      </div>

    </footer>
  );
}

export default Footer;
