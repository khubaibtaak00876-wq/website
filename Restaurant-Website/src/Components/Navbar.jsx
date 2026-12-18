
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg sar-navbar">
      <div className="container">

        <Link className="navbar-brand sar-logo" to="/">
          SAR <span>TEST</span>
        </Link>

        <button
          className="navbar-toggler bg-warning"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/">HOME</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">ABOUT</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/menu">MENU</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/gallery">GALLERY</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contact">CONTACT</Link>
            </li>

          </ul>

          <Link to="/contact" className="btn booking-btn ms-lg-4">
            BOOK A TABLE
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
