
import { useEffect } from "react";

import Header from "./components/Header";
import Menu from "./components/Menu";
import Reservation from "./components/Reservation";

import { useCart } from "./context/useCart";
import useFetch from "./hooks/useFetch";

import "./App.css";

function App() {
  const { cart, removeFromCart, total } = useCart();

  const { data, loading, error } = useFetch(
    "https://jsonplaceholder.typicode.com/posts/1"
  );

  useEffect(() => {
    document.title = "Mulliri Cafe";

    console.log("Mulliri Cafe mounted");

    return () => {
      console.log("Mulliri Cafe unmounted");
    };
  }, []);

  return (
    <>
      <Header />

      <main>
        {/* Hero Section */}
        <section className="hero" id="home">
          <p className="subtitle">WELCOME TO MULLIRI CAFE</p>

          <h1>Good coffee starts the day right</h1>

          <p>
            Coffee roasted fresh every morning, homemade pastries
            and a table waiting for you.
          </p>

          <a href="#menu" className="hero-button">
            Explore Our Menu
          </a>
        </section>

        {/* Menu Section */}
        <Menu />

        {/* About Section */}
        <section id="about">
          <h2>About Us</h2>

          <p>
            Mulliri Cafe is a small neighbourhood spot in Prishtina
            where the coffee is roasted fresh every morning.
            We serve classic espresso drinks, homemade pastries
            and good conversation, whether you stop by for five
            minutes or stay all afternoon.
          </p>
        </section>

        {/* Opening Hours */}
        <section id="hours">
          <h2>Opening Hours</h2>

          <ul>
            <li>Monday - Friday: 07:00 - 23:00</li>
            <li>Saturday: 08:00 - 00:00</li>
            <li>Sunday: 09:00 - 22:00</li>
          </ul>
        </section>

        {/* Shopping Cart */}
        <section id="cart">
          <h2>Your Shopping Cart</h2>

          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <>
              {cart.map((item, index) => (
                <div className="cart-item" key={index}>
                  <span>
                    {item.name} - €{item.price.toFixed(2)}
                  </span>

                  <button onClick={() => removeFromCart(index)}>
                    Remove
                  </button>
                </div>
              ))}

              <h3>Total: €{total.toFixed(2)}</h3>
            </>
          )}
        </section>

        {/* Reservation Section */}
        <Reservation />

        {/* Today's Coffee Note */}
        <section className="api-section">
          <p className="note-label">A LITTLE MOMENT OF INSPIRATION</p>

          <h2>Today's Coffee Note</h2>

          <div className="coffee-note-content">
            <h3>Make Time for What Matters</h3>

            <blockquote>
              "A good cup of coffee and a peaceful moment
              can make even an ordinary day feel special."
            </blockquote>

            <p>
              Slow down, enjoy every sip, and appreciate
              the little things in life. Sometimes happiness
              is simply found in a warm cup of coffee.
            </p>
          </div>

          {loading && <p>Connecting to our cafe journal...</p>}

          {error && (
            <p>Our cafe journal is temporarily unavailable.</p>
          )}

          {data && (
            <p className="api-status">
              Our cafe journal is connected successfully.
            </p>
          )}
        </section>

        {/* Contact Section */}
        <section id="contact" className="contact-section">
          <p className="contact-label">GET IN TOUCH</p>

          <h2>We'd Love to Hear From You</h2>

          <p className="contact-description">
            Every great conversation starts with a simple hello.
            Whether you have a question, a suggestion, or want
            to plan your next visit, we would be happy to hear
            from you.
          </p>

          <div className="contact-info">
            <div>
              <h3>Visit Us</h3>
              <p>
                Stop by Mulliri Cafe and enjoy your favourite
                coffee in a warm and welcoming atmosphere.
              </p>
            </div>

            <div>
              <h3>Reservations</h3>
              <p>
                Planning a visit with friends or family?
                Reserve your table and let us welcome you.
              </p>
              <a href="#reserve">Make a Reservation</a>
            </div>

            <div>
              <h3>Stay Connected</h3>
              <p>
                Thank you for being part of our cafe community.
                We look forward to seeing you again!
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer>
        <p>© 2026 Mulliri Cafe. All rights reserved.</p>
        <p>Made with love and coffee.</p>
      </footer>
    </>
  );
}

export default App;
