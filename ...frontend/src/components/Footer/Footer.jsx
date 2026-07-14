import { assets } from "../../assets/frontend_assets/assets";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <Link to="/" className="logo-link" aria-label="Tastivo">
            <svg className="logo" width="220" height="64" viewBox="0 0 280 80" xmlns="http://www.w3.org/2000/svg" role="img" aria-hidden="false">
              <defs>
                <linearGradient id="g" x1="0" x2="1">
                  <stop offset="0%" stopColor="#FF6A00" />
                  <stop offset="100%" stopColor="#FFB800" />
                </linearGradient>
              </defs>
              <rect width="280" height="80" rx="12" fill="transparent" />
              <g transform="translate(14,12)">
                <circle cx="28" cy="28" r="28" fill="#ff0000" />
                <path d="M22 20c4-6 18-6 22 0 4 6-4 18-11 22-7-4-15-16-11-22z" fill="#fff" opacity="0.95" />
                <text x="72" y="44" fontFamily="Segoe UI, Roboto, Arial" fontSize="44" fill="#ff0000">Tastivo</text>
              </g>
            </svg>
          </Link>
          <p>
            Welcome to Tastivo, your trusted food delivery partner. We bring
            delicious, fresh, and high-quality meals directly to your doorstep
            with fast and reliable delivery service. From healthy salads and
            tasty pizzas to desserts and drinks, we offer a wide variety of
            dishes to satisfy every craving. Our mission is to provide the best
            food experience with excellent customer service, affordable prices,
            and quick delivery anytime, anywhere. Enjoy your favorite meals with
            Tastivo and make every order special.
          </p>
          <div className="footer-social-icons">
            <img src={assets.facebook_icon} alt="" />
            <img src={assets.linkedin_icon} alt="" />
            <img src={assets.twitter_icon} alt="" />
          </div>
        </div>
        <div className="footer-content-center">
          <h2>COMPANY</h2>
          <ul>
            <li>Home</li>
            <li>About us</li>
            <li>Delivery</li>
            <li>Privacy policy</li>
          </ul>
        </div>
        <div className="footer-content-right">
          <h2>GET IN TOUCH</h2>
          <ul>
            <li>+91 953-798-4803</li>
            <li>tastivo@gmail.com</li>
          </ul>
        </div>
      </div>
      <hr />
      <p className="footer-copyright">
        Copyright 2026 @ Tastivo.com - All Right reseved.
      </p>
    </div>
  );
};
export default Footer;
