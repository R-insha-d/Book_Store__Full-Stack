import React from 'react'
import { Link } from 'react-router-dom'
import { IoMdPower } from "react-icons/io";



function AdminHeader() {
  return (
    <>
     <div className='d-flex justify-content-between align-items-center px-3 p-2'>
      <Link className="navbar-brand" to="/">
            <img
              src="https://pngimg.com/d/book_PNG51090.png"
              width="40"
              alt="Book"
            />
          </Link>

          <button className='btn btn-outline-dark d-flex gap-2 align-items-center border rounded-lg '>
            <IoMdPower /> Logout
          </button>
    </div>
    <div className='w-100 text-white p-2' style={{background:"black"}}>
    <marquee className="pt-1" behavior="" direction="">
      Welcome,  Admin!    You're all set to manage and monitor the system. Let’s get to work!
    </marquee>
    </div>
    </>
  )
}

export default AdminHeader