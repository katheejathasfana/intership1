import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="navbar navbar-dark bg-dark px-4 d-flex justify-content-between">
      
      {/* Logo / Title */}
      <Link to='/' className='text-decoration-none'>
      <h4 className="text-white m-0">Tour App</h4>
      </Link>

      {/* Button */}
      <Link to="/addtours" className="text-decoration-none">
        <button className="btn btn-warning fw-bold">
          + Add Tour
        </button>
      </Link>

    </nav>
  )
}

export default Navbar