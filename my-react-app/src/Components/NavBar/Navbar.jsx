import { Link, NavLink } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa';

function Navbar({ cartCount }) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow-sm sticky-top">
      <div className="container-fluid">

        {/* Logo */}
        <Link className="navbar-brand fw-bold fs-4" to="/">
          🛒 Trendy Store
        </Link>

        {/* Toggler Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible Menu */}
        <div
          className="collapse navbar-collapse bg-primary p-3 p-lg-0"
          id="navbarNav"
        >
          <ul className="navbar-nav ms-auto text-center text-lg-start mt-3 mt-lg-0">

            {/* Home */}
            <li className="nav-item">
              <NavLink
                to="/"
                className="nav-link"
                style={({ isActive }) => ({
                  fontWeight: isActive ? 'bold' : '',
                  color: isActive ? '#fff' : '#e0e0e0'
                })}
              >
                Home
              </NavLink>
            </li>

            {/* Products */}
            <li className="nav-item">
              <NavLink
                to="/products"
                className="nav-link"
                style={({ isActive }) => ({
                  fontWeight: isActive ? 'bold' : '',
                  color: isActive ? '#fff' : '#e0e0e0'
                })}
              >
                Products
              </NavLink>
            </li>

            {/* About */}
            <li className="nav-item">
              <NavLink
                to="/about"
                className="nav-link"
                style={({ isActive }) => ({
                  fontWeight: isActive ? 'bold' : '',
                  color: isActive ? '#fff' : '#e0e0e0'
                })}
              >
                About
              </NavLink>
            </li>

            {/* Contact */}
            <li className="nav-item">
              <NavLink
                to="/contact"
                className="nav-link"
                style={({ isActive }) => ({
                  fontWeight: isActive ? 'bold' : '',
                  color: isActive ? '#fff' : '#e0e0e0'
                })}
              >
                Contact
              </NavLink>
            </li>

            {/* Cart Icon */}
            <li className="nav-item ms-lg-3 mt-3 mt-lg-0">
              <NavLink
                to="/cart"
                className="nav-link position-relative d-inline-block"
              >
                <FaShoppingCart size={20} />
                {cartCount > 0 && (
                  <span
                    className="badge bg-danger position-absolute top-0 start-100 translate-middle"
                    style={{ fontSize: '0.7rem' }}
                  >
                    {cartCount}
                  </span>
                )}
              </NavLink>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;
