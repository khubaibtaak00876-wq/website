
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">

      <section className="home-hero">
        <div className="container">
          <div className="hero-content">
            <span>WELCOME TO SAR TEST</span>
            <h1>Enjoy Our Delicious <br />Food & Taste</h1>
            <p>
              Discover amazing flavors, fresh ingredients
              and unforgettable dining experiences.
            </p>

            <Link to="/menu" className="hero-btn">
              EXPLORE MENU
            </Link>
          </div>
        </div>
      </section>

      <section className="welcome-section container">
        <div className="row align-items-center">
          <div className="col-md-6">
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800"
              alt="Restaurant interior"
              className="welcome-img"
            />
          </div>

          <div className="col-md-6 welcome-text">
            <span>ABOUT OUR RESTAURANT</span>
            <h2>Welcome To SAR TEST Restaurant</h2>
            <p>
              We serve delicious food prepared with fresh
              ingredients and passion. Our goal is to make
              every meal special for our customers.
            </p>
            <Link to="/about" className="hero-btn">
              READ MORE
            </Link>
          </div>
        </div>
      </section>

      <section className="home-special">
        <div className="container text-center">
          <span>OUR SPECIALITIES</span>
          <h2>Popular Dishes</h2>

          <div className="row mt-4">

            <div className="col-md-4 mb-4">
              <div className="dish-card">
                <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600" alt="Burger" />
                <h4>Special Burger</h4>
                <p>Fresh and delicious burger.</p>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="dish-card">
                <img src="https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600" alt="Pizza" />
                <h4>Italian Pizza</h4>
                <p>Hot pizza with fresh toppings.</p>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="dish-card">
                <img src="https://images.unsplash.com/photo-1544025162-d76694265947?w=600" alt="BBQ" />
                <h4>Special BBQ</h4>
                <p>Delicious grilled food.</p>
              </div>
            </div>

          </div>

          <Link to="/menu" className="hero-btn">
            VIEW FULL MENU
          </Link>
        </div>
      </section>

    </div>
  );
}

export default Home;
