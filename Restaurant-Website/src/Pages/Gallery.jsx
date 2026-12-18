
import "./Gallery.css";

function Gallery() {
  const images = [
    "photo-1517248135467-4c7edcad34c4",
    "photo-1568901346375-23c9450c58cd",
    "photo-1579751626657-72bc17010498",
    "photo-1544025162-d76694265947",
    "photo-1473093295043-cdd812d0e601",
    "photo-1512621776951-a57141f2eefd",
    "photo-1555396273-367ea4eb4db5",
    "photo-1504674900247-0877df9cc836",
    "photo-1414235077428-338989a2e8c0"
  ];

  return (
    <div className="gallery-page">

      <section className="gallery-banner">
        <h1>Our Gallery</h1>
        <p>Explore Our Delicious Food & Restaurant</p>
      </section>

      <section className="container gallery-section">

        <div className="text-center">
          <span>OUR FOOD COLLECTION</span>
          <h2>Beautiful Moments & Delicious Food</h2>
        </div>

        <div className="row mt-5">

          {images.map((image, index) => (
            <div className="col-lg-4 col-md-6 mb-4" key={index}>
              <div className="gallery-card">
                <img
                  src={`https://images.unsplash.com/${image}?w=700`}
                  alt={`Restaurant gallery ${index + 1}`}
                />

                <div className="gallery-overlay">
                  <h4>SAR TEST</h4>
                  <p>Our Special Collection</p>
                </div>
              </div>
            </div>
          ))}

        </div>

      </section>

    </div>
  );
}

export default Gallery;
