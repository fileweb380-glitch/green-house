import React from "react";

const menuItems = [
  {
    id: 1,
    name: "Waffle Fruit Platter",
    image: "/photo_2026-07-21_10-49-20.jpg",
    desc: "Simple food and usually recommed for gymer",
    price: "$4.50"
  },
  {
    id: 2,
    name: "normal Burger",
    image: "/photo_2026-07-21_10-25-51.jpg",
    desc: "Simple and it's haven't fat",
    price: "$4.00"
  },
  {
    id: 3,
    name: "Specail Burger",
    image: "/spicy-burger-7323694_1280.jpg",
    desc: "Soft and sweety burger",
    price: "$6.00"
  },
  {
    id: 4,
    name: "Club Sandwich",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600",
    desc: "Fresh vegetables, chicken and cheese.",
    price: "$7.50"
  },
  {
    id: 5,
    name: "Fresh Juices",
    image: "/photo_2026-07-21_10-31-55.jpg",
    desc: "100% natural fresh juice.",
    price: "$3.50"
  },
  {
    id: 6,
    name: "Pizza",
    image: "/photo_2026-07-21_10-32-01.jpg",
    desc: "Sweety pizza with your choice",
    price: "$3.00"
  }
];

export default function Menu() {
  return (
    <section className="menu" id="menu">

      <h4>OUR MENU</h4>
      <h2>Discover Our Delicious Menu</h2>

      <div className="menu-container">

        {menuItems.map((item) => (
          <div className="menu-card" key={item.id}>

            <img src={item.image} alt={item.name} />

            <div className="menu-content">
              <h3>{item.name}</h3>

              <p>{item.desc}</p>

              <div className="menu-bottom">
                <span>{item.price}</span>

                <button>Order Now</button>
              </div>
            </div>

          </div>
        ))}

      </div>

    </section>
  );
}