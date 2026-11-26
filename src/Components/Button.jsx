import {useState} from 'react'
import './Button.css'

function Button({name, content}) {
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [clicked, setClicked] = useState(false);
  return (
    <div className="long-btn-container">
    <button style={clicked ? { color: "gold", borderRadius: "10px 10px 0 0" } : { color: "white" }} onClick={() => {
      setDropdownOpen(!dropdownOpen);
      setClicked(!clicked);
    }} className="long-btn">
      {name}
    </button>
    {dropdownOpen && <div className='Dropdown-content'>{content}</div>}
    </div>
  )
}

export default Button