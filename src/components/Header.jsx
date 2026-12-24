import { useState } from "react";
import { useCart } from "../context/useCart";
function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { cart } = useCart();

  return (
    <header className="site-header">
      <a href="#home" className="logo">
        Mulliri Cafe
      </a>

      <button
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        ☰
      </button>

      <nav className={menuOpen ? "nav active" : "nav"}>
        <a href="#menu" onClick={() => setMenuOpen(false)}>
          Menu
        </a>

        <a href="#about" onClick={() => setMenuOpen(false)}>
          About us
        </a>

        <a href="#hours" onClick={() => setMenuOpen(false)}>
          Opening hours
        </a>

        <a href="#reserve" onClick={() => setMenuOpen(false)}>
          Reserve
        </a>

        <a href="#contact" onClick={() => setMenuOpen(false)}>
          Contact
        </a>

        <a href="#cart" onClick={() => setMenuOpen(false)}>
          Cart ({cart.length})
        </a>
      </nav>
    </header>
  );
}

export default Header;