import "./Navbar.css";
import { assets } from "../../assets/admin_assets/assets";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="navbar">
  <div className="logo-section">
    <Link to="/" className="logo-link" aria-label="Tastivo">
      <svg
        className="logo"
        width="220"
        height="64"
        viewBox="0 0 280 80"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="g" x1="0" x2="1">
            <stop offset="0%" stopColor="#FF6A00" />
            <stop offset="100%" stopColor="#FFB800" />
          </linearGradient>
        </defs>

        <g transform="translate(14,12)">
          <circle cx="28" cy="28" r="28" fill="#ff0000" />
          <path
            d="M22 20c4-6 18-6 22 0 4 6-4 18-11 22-7-4-15-16-11-22z"
            fill="#fff"
          />
          <text
            x="72"
            y="44"
            fontFamily="Segoe UI, Roboto, Arial"
            fontSize="44"
            fill="#ff0000"
          >
            Tastivo
          </text>
        </g>
      </svg>
    </Link>

    <p className="admin-panel">Admin Panel</p>
  </div>

  <img className="profile" src={assets.profile_image} alt="Profile" />
</div>
  );
};

export default Navbar;
