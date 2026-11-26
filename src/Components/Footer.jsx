import './Footer.css'
import emailIcon from '../assets/email icon.png'
import phoneIcon from '../assets/phone icon.png'
import Logo from '../assets/LOGO.png'
import whatsappIcon from '../assets/whatsApp.png'

function Footer() {
  return (
    <div className='Footer-content'>
      <div className='first-section'>
         <div className='Contacts'>
        <h3 >Contacts</h3>
        <span className='contact-info'>
          <img src={emailIcon} alt="Email" className="contact-icon" />
          <p>rtconsultants@email.co.za</p>
        </span>
        
          <span className='contact-info'>
            <img src={phoneIcon} alt="Phone" className="contact-icon" />
            <p> 071 234 5678</p>
          </span>

             <span className='contact-info'>
            <img src={whatsappIcon} alt="WhatsApp" className="contact-icon" />
            <p> 071 234 5678</p>
          </span>
      </div>
      
              <img src={Logo} alt="Logo" className="Footer-logo" />
    

      </div>
     

      <p className='Copyrights'> © R&T Consultants 2024. All rights reserved.</p>
    </div>
  )
}

export default Footer