import React from 'react'
import { Link } from 'react-router-dom'
import { FaUser } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { LuMenu } from "react-icons/lu";
import Logo from "../../assets/header-logo.png"



function Header() {
  return (
    <>
      <nav class="navbar navbar-expand-lg bg-body-tertiary ">
        <div className="container-fluid d-none d-lg-flex justify-content-between align-items-center">

          <div className="w-25">
            <Link className="navbar-brand" to="/">
              <img
                src="./header-logo.png"
                width="40"
                alt="Book Logo"
              />
            </Link>
          </div>

          <div className="container text-center">
            <h2
              style={{
                fontSize: "24px",
                fontWeight: "bold",
                color: "black",
                lineHeight: "100%",
              }}
            >
              BookStore
            </h2>
          </div>

          <div className="collapse navbar-collapse">
            <div className="container d-flex gap-3 align-items-center">
              <FaInstagram size={16} />
              <FaFacebook size={16} />
              <FaXTwitter size={16} />
              <Link className='btn d-flex gap-2 border border-1 border-dark btn-outline-dark justify-content-center align-items-center p-2' to={'/login'} style={{ borderRadius: "10px" }} >Login<FaUser size={18} color="gray" /></Link>
            </div>
          </div>

        </div>
        {/* mobile screen */}
        <div className="container d-flex justify-content-between align-items-center px-4 d-lg-none">
          <Link className="navbar-brand" to="/">
            <img
              src="https://pngimg.com/d/book_PNG51090.png"
              width="40"
              alt="Book"
            />
          </Link>

          <h2 style={{ fontSize: "24px", fontWeight: "bold", color: "black", lineHeight: "100%" }}>
            BookStore
          </h2>
        </div>

      </nav>


      <nav class="navbar navbar-expand-lg bg-body-tertiary p-0">
        <div class="container-fluid py-2" style={{ backgroundColor: "rgba(30, 41, 57, 1)" }}>
          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo02" aria-controls="navbarTogglerDemo02" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"><LuMenu color='white' size={30}/></span>
          </button>
          <Link className='btn d-flex gap-2 d-lg-none border border-2 justify-content-center align-items-center p-2' to={'/login'} style={{ borderRadius: "10px",color:"white" }} >Login<FaUser size={18} color="gray" /></Link>
          <div class="collapse navbar-collapse" id="navbarTogglerDemo02">
            <div className='w-100 d-flex justify-content-center'>
              <ul class="navbar-nav mb-2 mb-lg-0 text-center ">
              <li class="nav-item ">
                <Link class="nav-link active text-white" aria-current="page" to={'/'}>Home</Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link active text-white" aria-current="page" to={'/books'}>Books</Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link active text-white" aria-current="page" to={'/career'}>Career</Link>
              </li>
              <li class="nav-item">
                <Link class="nav-link active text-white" aria-current="page" to={'/contact'}>Contact</Link>
              </li>
            </ul>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Header