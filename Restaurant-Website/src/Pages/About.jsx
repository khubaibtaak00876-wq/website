
import "./About.css";

function About() {
  return (
    <div className="about-page">

      <section className="about-banner">
        <div className="container">
          <h1>About Us</h1>
          <p>Discover Our Story & Passion</p>
        </div>
      </section>

      <section className="container about-content">
        <div className="row align-items-center">

          <div className="col-md-6">
            <img
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800"
              alt="Restaurant"
              className="about-img"
            />
          </div>

          <div className="col-md-6 about-info">
            <span>OUR STORY</span>
            <h2>Welcome To SAR TEST Restaurant</h2>

            <p>
              SAR TEST Restaurant is a place where great
              food meets amazing hospitality. We believe
              that every meal should be a memorable experience.
            </p>

            <p>
              Our chefs prepare delicious meals using
              fresh ingredients, quality products and
              traditional cooking techniques.
            </p>

            <h4>Our Mission</h4>
            <p>
              To provide delicious food and excellent
              service to every customer.
            </p>
          </div>

        </div>
      </section>

      <section className="about-values">
        <div className="container text-center">
          <h2>Why Choose Us?</h2>

          <div className="row mt-4">
            <div className="col-md-4 mb-3">
              <div className="value-card">
                <h3>01</h3>
                <h4>Fresh Food</h4>
                <p>Fresh ingredients in every meal.</p>
              </div>
            </div>

            <div className="col-md-4 mb-3">
              <div className="value-card">
                <h3>02</h3>
                <h4>Best Quality</h4>
                <p>We focus on quality and taste.</p>
              </div>
            </div>

            <div className="col-md-4 mb-3">
              <div className="value-card">
                <h3>03</h3>
                <h4>Great Service</h4>
                <p>Friendly service for everyone.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default About;
