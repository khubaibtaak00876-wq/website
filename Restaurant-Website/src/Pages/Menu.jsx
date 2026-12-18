
import "./Menu.css";

function Menu() {
  const dishes = [
    {
      name: "Special Burger",
      price: "Rs. 850",
      image: "photo-1568901346375-23c9450c58cd",
      description: "Fresh burger with cheese and special sauce."
    },
    {
      name: "Italian Pizza",
      price: "Rs. 1200",
      image: "photo- pizza",
      description: "Delicious pizza with cheese and toppings."
    },
    {
      name: "Chicken BBQ",
      price: "Rs. 950",
      image: "photo-1544025162-d76694265947",
      description: "Juicy grilled chicken with special spices."
    },
    {
      name: "Pasta",
      price: "Rs. 750",
      image: "photo-1473093295043-cdd812d0e601",
      description: "Creamy pasta with fresh ingredients."
    },
    {
      name: "French Fries",
      price: "Rs. 400",
      image: "photo-1573080496219-bb080dd4f877",
      description: "Crispy golden french fries."
    },
    {
      name: "Fresh Salad",
      price: "Rs. 500",
      image: "photo-1512621776951-a57141f2eefd",
      description: "Healthy salad with fresh vegetables."
    }
  ];

  return (
    <div className="menu-page">

      <section className="menu-banner">
        <h1>Our Menu</h1>
        <p>Delicious Food For Everyone</p>
      </section>

      <section className="container menu-section">
        <div className="text-center">
          <span>DISCOVER OUR FOOD</span>
          <h2>Our Popular Dishes</h2>
        </div>

        <div className="row mt-5">

          {dishes.map((dish, index) => (
            <div className="col-lg-4 col-md-6 mb-4" key={index}>
              <div className="menu-card">

                <img
                  src={
                    index === 1
                      ? "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=600"
                      : `https://images.unsplash.com/${dish.image}?w=600`
                  }
                  alt={dish.name}
                />

                <div className="menu-card-content">
                  <h4>{dish.name}</h4>
                  <p>{dish.description}</p>
                  <h5>{dish.price}</h5>
                </div>

              </div>
            </div>
          ))}

        </div>
      </section>

    </div>
  );
}

export default Menu;
