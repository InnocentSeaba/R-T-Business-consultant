import { Routes, Route, useLocation } from 'react-router-dom'
import Home from './Pages/Home'
import Aboutus from './Pages/Aboutus'
import Services from './Pages/Services'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import FirstPage from './Pages/firstpage'
import './App.css'


function App() {
   const location = useLocation();
   const hide= ["/"].includes(location.pathname) 

 

  return (
    <>
     {!hide && <Navbar/> } 
   
     <Routes>
          <Route path="/" element={<FirstPage/>} />
          <Route  path='/Home' element={<Home/>} />
          <Route  path='/Aboutus' element={<Aboutus/>} />
          <Route  path='/Services' element={<Services/>} />
     </Routes>
   
       {!hide && <Footer/>}
       </>
  )
}

export default App
