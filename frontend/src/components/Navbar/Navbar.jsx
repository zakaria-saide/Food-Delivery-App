import {useState} from 'react'
import './Navbar.css'
import { assets } from '../../assets/assets'
import { Link } from 'react-router-dom'

const Navbar = () => {

    const [menu,setMenu] = useState("")

  return (
    <div className='navbar'>
      <img src={assets.logo} alt="" className="logo" />
      <ul className="navbar-menu">
        <Link to='/' onClick={()=>{setMenu('Home')}} className={menu === 'Home' ? 'active':''}>Home</li>
        <a href='#explore-menu' onClick={()=>{setMenu('Menu')}} className={menu === 'Menu' ? 'active':''}>Menu</li>
        <a href='#app-download' onClick={()=>{setMenu('Mobile-app')}} className={menu === 'Mobile-app' ? 'active':''}>Mobile-app</li>
        <a href='#footer' onClick={()=>{setMenu('Contact us')}} className={menu === 'Contact us' ? 'active':''}>Contact us</li>
      </ul>
      <div className="navbar-right">
        <img src={assets.search_icon} alt="" className="search-icon" />
        <div className="navbar-basket-icon">
            <img src={assets.basket_icon} alt="" />
            <div className="dot"></div>
        </div>
        <button>Sign In</button>
      </div>
    </div>
  )
}

export default Navbar
