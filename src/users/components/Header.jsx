import React from 'react'
import { useState, useEffect } from 'react'
import { useContext } from 'react';
import { profileContext } from '../../contextApi/ContextApi';


import { FaUser } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { LuMenu } from "react-icons/lu";
import Logo from "../../assets/header-logo.png"
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import base_Url from '../../services/baseUrl';
import { NavLink } from 'react-router-dom';
import { authRoleContext } from '../../contextApi/AuthContextApi';


function Header() {
  const [username, setUsername] = useState("")
  const [profilelogo, setProfileLogo] = useState("")
  const navigate = useNavigate()

  const { profileStatus, setProfileStatus } = useContext(profileContext)

  const {setRole} = useContext(authRoleContext)

  const signout = () => {
    sessionStorage.clear()
    toast.success("Logout Successful")
    navigate('/login')
    setRole("")
  }

  useEffect(() => {
    if (sessionStorage.getItem('uname')) {
      setUsername(sessionStorage.getItem('uname'))
      setProfileLogo(sessionStorage.getItem('dp'))
    }
    else {
      setUsername("")
    }
  }, [profileStatus])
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

          <div className="collapse navbar-collapse ">
            <div className="container d-flex gap-3 align-items-center">
              <FaInstagram size={16} />
              <FaFacebook size={16} />
              <FaXTwitter size={16} />
              <div className="d-flex align-items-center justify-content-end gap-2">
                {/* if user is logged in */}
                {username ? (
                  <div className="dropdown">
                    <button
                      className="btn btn-outline-dark dropdown-toggle d-flex align-items-center"
                      type="button"
                      id="dropdownMenuButton"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      <img src={profilelogo ? profilelogo.startsWith("https://lh3.googleusercontent.com") ? profilelogo : `${base_Url}/uploadImg/${profilelogo}`
                        :
                        "https://i.guim.co.uk/img/media/dd3acbcaaf6da1b900426ab7ca78bdab3338bf0b/333_91_2292_1376/master/2292.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=7c0e8d567682dde9fb072f573b8f3b85"} width={45} height={45} style={{ borderRadius: "50%", marginRight: "6px" }} alt="" />
                      {username}
                    </button>

                    <ul className="dropdown-menu dropdown-menu-end shadow">
                      <li>
                        <Link className="dropdown-item" to="/user-profile">
                          Profile
                        </Link>
                      </li>
                      <li>
                        <hr className="dropdown-divider" />
                      </li>
                      <li className='p-0'>
                        <button className="dropdown-item" onClick={signout}>
                          Logout
                        </button>
                      </li>
                    </ul>
                  </div>
                ) : (
                  /* if user is not logged in */
                  <Link
                    className="btn btn-outline-dark d-flex align-items-center gap-2 px-3 py-2"
                    to="/login"
                    style={{ borderRadius: "10px" }}
                  >
                    Login <FaUser size={18} color="gray" />
                  </Link>
                )}
              </div>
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

          <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo02">
            <span class="navbar-toggler-icon">
              <LuMenu color='white' size={30} />
            </span>
          </button>

          {username ? (
            <div className="dropdown d-lg-none">
              <button
                className="btn btn-outline-dark dropdown-toggle d-flex align-items-center"
                type="button"
                id="dropdownMenuButton"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <img src={profilelogo ? profilelogo.startsWith("https://lh3.googleusercontent.com") ? profilelogo : `${base_Url}/uploadImg/${profilelogo}`
                  :
                  "https://i.guim.co.uk/img/media/dd3acbcaaf6da1b900426ab7ca78bdab3338bf0b/333_91_2292_1376/master/2292.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=7c0e8d567682dde9fb072f573b8f3b85"} width={45} height={45} style={{ borderRadius: "50%", marginRight: "6px" }} alt="" />
                {username}
              </button>

              <ul className="dropdown-menu dropdown-menu-end shadow">
                <li>
                  <Link className="dropdown-item" to="/user-profile">
                    Profile
                  </Link>
                </li>
                <li>
                  <hr className="dropdown-divider" />
                </li>
                <li className='p-0'>
                  <button className="dropdown-item" onClick={signout}>
                    Logout
                  </button>
                </li>
              </ul>
            </div>
          ) :
            <NavLink
              className='btn d-flex gap-2 d-lg-none border border-2 justify-content-center align-items-center p-2'
              to={'/login'}
              style={{ borderRadius: "10px", color: "white" }}
            >
              Login <FaUser size={18} color="gray" />
            </NavLink>}


          <div class="collapse navbar-collapse" id="navbarTogglerDemo02">
            <div className='w-100 d-flex justify-content-center'>
              <ul class="navbar-nav mb-2 mb-lg-0 text-center">

                <li class="nav-item">
                  <NavLink to="/" className="nav-link text-white">
                    Home
                  </NavLink>
                </li>

                <li class="nav-item">
                  <NavLink to="/books" className="nav-link text-white">
                    Books
                  </NavLink>
                </li>

                <li class="nav-item">
                  <NavLink to="/career" className="nav-link text-white">
                    Career
                  </NavLink>
                </li>

                <li class="nav-item">
                  <NavLink to="/contact" className="nav-link text-white">
                    Contact
                  </NavLink>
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