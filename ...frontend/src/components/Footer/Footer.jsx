import React from "react";
import { assets } from "../../assets/frontend_assets/assets";
import "./Footer.css";

const Footer = () => {
  return (
    <div className="footer" id="footer">
      <div className="footer-content">
        <div className="footer-content-left">
          <img className="logo" src={assets.logo} alt="" />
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
