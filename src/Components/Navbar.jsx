import './Navbar.css'
import logo from '../assets/small logo.png'
import { Link } from 'react-router-dom'
import Menu from '../assets/Menu-icon.png'
import { useState } from 'react'


function Navbar() {

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  return (
    <div className="navbar">
      <img src={logo} alt="Logo" className="Nav-logo" />
      <nav className="Nav-links">
       
          <Link to="/Home" className="Nav-link">Home</Link>
          <Link to="/Services" className="Nav-link">Services</Link>
          <Link to="/Aboutus" className="Nav-link-B"  onClick={() => console.log("Home clicked")} >About Us</Link>
       
      </nav>
      <button className='Menu-btn' onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <img src={Menu} alt="Menu" className="Nav-menu" />
    
      </button>

      {isMenuOpen && (
        <div className="Nav-dropdown" >
          <button className="Nav-close-btn" onClick={() => setIsMenuOpen(false)}>X</button>
          <div className="Nav-dropdown-content">
          <Link to="/Home" className="Nav-link" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link to="/Services" className="Nav-link" onClick={() => setIsMenuOpen(false)}>Services</Link>
          <Link to="/Aboutus" className="Nav-link" onClick={() => setIsMenuOpen(false)}>About Us</Link>
          </div>
        </div>
      )}
    </div>
  )
}

export default Navbar