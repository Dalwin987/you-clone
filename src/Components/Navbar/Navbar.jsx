import React from 'react'
import './Navbar.css'
import menu_icon from '../../assets/menu.png'
import ram from '../../assets/ram.jpg'
import search_icon from '../../assets/search.png'
import upload_icon from '../../assets/upload.png'
import more_icon from '../../assets/more.png'
import notification_icon from '../../assets/notification.png'
import jack_img from '../../assets/jack.png'
import profile from '../../assets/profileee.jpeg'
import { Link } from 'react-router-dom'
import Typewriter from "typewriter-effect";
const Navbar = ({ setSidebar }) => {

    const sidebar_toggle = () => {
        setSidebar((prev) => prev=== false ? true : false);
    }

    return (
        <nav className='flex-div'>
            <div className="nav-left flex-div">
                <img src={menu_icon} alt="" className="menu-icon" onClick={sidebar_toggle} />
                <Link to='/'> <img src={ram} alt="" className="logo" /></Link>
            </div> 
           <div className='ram'>
           <h1 className="type wri"></h1>
            <Typewriter
              options={{
                strings: [
                    "R A N D O M _______A C C E S S _______ M E D I A "
                    
                ],
                autoStart: true,
                loop: true,
                delay: 50,
                deleteSpeed: 30,
              }}
            />
        </div>
            <div className="nav-right flex-div">
                <img src={upload_icon} alt="" />
                <img src={more_icon} alt="" />
                <img src={notification_icon} alt="" />
                <img src={profile} alt="" className="user-icon" />
            </div>
        </nav>
    )
}

export default Navbar
