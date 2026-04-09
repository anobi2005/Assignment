import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <nav className='navbar'>
            <h2>My Portfolio</h2>
            <div>
                <Link to='/home'>Home</Link>
                <Link to='/contacts'>Contacts</Link>
                <Link to='/education'>Education</Link>
                <Link to='/skills'>Skills</Link>
                <Link to='/weather'>Weather</Link>
            </div>
        </nav>
)
}

export default Navbar