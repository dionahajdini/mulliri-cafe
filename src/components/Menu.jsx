
import { useCart } from "../context/useCart";

const drinks = [
  {
    id: 1,
    name: "Espresso",
    description: "Strong, short, classic.",
    price: 1.00,
    image: "/media/espresso-800.jpg",
  },
  {
    id: 2,
    name: "Macchiato",
    description: "Espresso with a touch of milk foam.",
    price: 1.20,
    image: "/media/macchiato-800.jpg",
  },
  {
    id: 3,
    name: "Cappuccino",
    description: "One third coffee, one third milk, one third foam.",
    price: 1.50,
    image: "/media/cappuccino-800.jpg",
  },
  {
    id: 4,
    name: "Latte",
    description: "Smooth coffee with plenty of milk.",
    price: 1.80,
    image: "/media/latte-800.jpg",
  },
  {
    id: 5,
    name: "Iced Coffee",
    description: "Served over ice for hot days.",
    price: 2.00,
    image: "/media/iced-coffee-800.jpg",
  },
  {
    id: 6,
    name: "Tea",
    description: "Mountain, mint or fruit.",
    price: 1.00,
    image: "/media/tea-800.jpg",
  },
];

function Menu() {
  const { addToCart } = useCart();

  return (
    <section id="menu">
      <h2>Our Menu</h2>

      <div className="drinks">
        {drinks.map((drink) => (
          <article className="drink-card" key={drink.id}>
            <img
              src={drink.image}
              alt={drink.name}
              className="drink-image"
            />

            <h3>{drink.name}</h3>

            <p>{drink.description}</p>

            <p className="price">
              €{drink.price.toFixed(2)}
            </p>

            <button
              className="add-button"
              onClick={() => addToCart(drink)}
            >
              Add to Cart
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Menu;
