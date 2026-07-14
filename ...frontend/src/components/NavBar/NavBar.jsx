import { useState } from 'react'
import './NavBar.css'
import { assets } from '../../assets/frontend_assets/assets'
import { Link, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { StoreContext } from '../../Context/StoreContext';
import { FaSearch } from "react-icons/fa";

const NavBar = ({setShowLogin}) => {

  const [menu, setMenu] = useState("home");

  const { getTotalCartAmount, token, setToken } = useContext(StoreContext);

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    navigate("/");

  }

  return (
    <div className='navbar' style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', transformOrigin: 'left center'}}>
      <Link to="/" className="logo-link" aria-label="Tastivo">
        {/* Inline Tastivo logo (SVG) */}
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
      <ul className="navbar-menu" style={{display: 'flex', listStyle: 'none', gap: '18px', margin: 0, padding: 0}}>
        <Link to='/' onClick={()=>setMenu("home")} className={menu==="home" ? "active" : ""}>home</Link>
        <a href='#explore-menu' onClick={()=>setMenu("menu")} className={menu==="menu" ? "active" : ""}>menu</a>
        <a href='#app-download' onClick={()=>setMenu("mobile-app")} className={menu==="mobile-app" ? "active" : ""}>mobile-app</a>
        <a href='#footer' onClick={()=>setMenu("contact-us")} className={menu==="contact-us" ? "active" : ""}>contact us</a>
      </ul>
      <div className="navbar-right" style={{display: 'flex', alignItems: 'center', gap: '12px'}}>
        <FaSearch style={{width: '30px', height: '30px', cursor: 'pointer'}} />
        <div className="navbar-search-icon" style={{position: 'relative'}}>
          <Link to="/cart"><img src={assets.basket_icon} alt="" style={{width: '44px', height: '44px'}}/></Link>
          <div className={ getTotalCartAmount()===0 ? "" : "dot" } style={{position: 'absolute', top: 2, right: 2}}></div>
        </div>
        {!token 
          ? <button onClick={()=>setShowLogin(true)} style={{padding: '12px 18px', fontSize: '16px'}}>Sign in</button> 
          : <div className='navbar-profile'>
              <img src={assets.profile_icon} alt="" />
              <ul className="navbar-profile-dropdown">
                <li><img src={assets.bag_icon} alt="" /><p>Orders</p></li>
                <hr />
                <li onClick={logout}><img src={assets.logout_icon} alt="" /><p>Logout</p></li>
              </ul>
           </div>
        }
        
      </div>
    </div>
  )
}

export default NavBar
