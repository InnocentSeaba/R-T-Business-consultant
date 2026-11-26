import "./firstpage.css"
import Logo from "../assets/LOGO.png"
import { useEffect} from "react"
import { useNavigate } from "react-router-dom"
function firstpage() {
  const Navigate = useNavigate();

   useEffect(() => {
    
    const Timer = setTimeout(() => {
      Navigate("/Home");
    }, 3000);
    return () => clearTimeout(Timer);
  }, [Navigate]);

  return (
    <div className="firstpage-CONTENT">
        <img src={Logo} alt="Logo" className="logo" />
    </div>
  )
}

export default firstpage