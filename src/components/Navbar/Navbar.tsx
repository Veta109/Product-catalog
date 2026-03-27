import { Link } from "react-router-dom";
import "./Navbar.scss";

const Navbar = () => {
  return (
    <header className="nav">
      <div className="container nav__wrap">
        <Link to="/" className="nav__logo">
          E<span>x</span>clusive<span>.</span>
        </Link>

        <ul className="nav__list">
          <li className="nav__list-item">
            <Link to="/" className="nav__list-item_link">Home</Link>
          </li>
          <li className="nav__list-item">
            <a href="#products" className="nav__list-item_link">Products</a>
          </li>
          <li className="nav__list-item">
            <a href="#footer" className="nav__list-item_link">Contacts</a>
          </li>
        </ul>
        <a href="tel:+998901234567" className="nav__telLink">
          <i className="fas fa-phone"></i>
        </a>
      </div>
    </header>
  );
};

export default Navbar;