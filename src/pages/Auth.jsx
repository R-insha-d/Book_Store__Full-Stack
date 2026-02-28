import React, { useState } from 'react'
import AuthBg from '../assets/auth-bg.jpg'
import { FaUser, FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from 'react-router-dom';
import styled from 'styled-components';

function Auth({ register }) {
  const authStyle = {
    backgroundImage: `url(${AuthBg})`,
    minHeight: "100vh",
    backgroundSize: 'cover',
    backgroundRepeat: "no-repeat",
    backgroundAttachment: "fixed",
    backgroundPosition: "center"
  }


  const StyledWrapper = styled.div`
  .primary-button {
   font-family: 'Ropa Sans', sans-serif;
      /* font-family: 'Valorant', sans-serif; */
   color: white;
   cursor: pointer;
   font-size: 13px;
   font-weight: bold;
   letter-spacing: 0.05rem;
   border: 1px solid #0E1822;
   padding: 0.8rem 2.1rem;
   background-image: url("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdlHTm6DMd2GkWIhLEzuOUk6owLdEsnhHgOA&s");
   background-color: #1f2a3a;
   background-size: 200%;
   background-position: 200%;
   background-repeat: no-repeat;
   transition: 0.3s ease-in-out;
   transition-property: background-position, border, color;
   position: relative;
   z-index: 1;
  }

  .primary-button:hover {
   border: 1px solid #408138;
   color: white;
   background-position: 40%;
  }

  .primary-button:before {
   content: "";
   position: absolute;
   background-color: #0E1822;
   width: 0.2rem;
   height: 0.2rem;
   top: -1px;
   left: -1px;
   transition: background-color 0.15s ease-in-out;
  }

  .primary-button:hover:before {
   background-color: white;
  }

  .primary-button:hover:after {
   background-color: white;
  }

  .primary-button:after {
   content: "";
   position: absolute;
   background-color: rgba(64, 129, 56, 1);
   width: 0.3rem;
   height: 0.3rem;
   bottom: -1px;
   right: -1px;
   transition: background-color 0.15s ease-in-out;
  }

  .button-borders {
   position: relative;
   width: fit-content;
   height: fit-content;
  }

  .button-borders:before {
   content: "";
   position: absolute;
   width: calc(100% + 0.5em);
   height: 50%;
   left: -0.3em;
   top: -0.3em;
   border: 1px solid rgba(64, 129, 56, 1);
   border-bottom: 0px;
      /* opacity: 0.3; */
  }

  .button-borders:after {
   content: "";
   position: absolute;
   width: calc(100% + 0.5em);
   height: 50%;
   left: -0.3em;
   bottom: -0.3em;
   border: 1px solid rgba(64, 129, 56, 1);
   border-top: 0px;
      /* opacity: 0.3; */
   z-index: 0;
  }

  .shape {
   fill: #0E1822;
  }`;

  const [showPassword, setShowPassword] = useState(false);


  return (
    <>
      <div className='w-100 d-flex justify-content-center align-items-center ' style={authStyle}>
        <div
          className="card border-0 text-white w-100 pt-4"
          style={{
            maxWidth: "420px",
            backgroundColor: "#1f2a3a",
            borderRadius: "12px",
            height: "auto"
          }}
        >
          <div className="card-body p-4 p-md-5">

            {/* Icon */}
            <div className="text-center mb-4">
              <div className="d-flex justify-content-center align-items-center mx-auto mb-2"
                style={{
                  width: "70px",
                  height: "70px",
                  borderRadius: "50%",
                  border: "2px solid white",
                }}
              >
                <FaUser size={30} />
              </div>
              <h4 className="fw-bold">{register ? <>Register</> : <>Login</>}</h4>
            </div>

            {/* Email */}
            <input
              type="email"
              className="form-control mb-3 py-2"
              placeholder="Email Id"
            />
            {
              register &&
              <input
                type="username"
                className="form-control mb-3 py-2"
                placeholder="User name"
              />
            }

            {/* Password */}
            <div className="position-relative mb-2">
              <input
                type={showPassword ? "text" : "password"}
                className="form-control py-2"
                placeholder="Password"
              />
              <span
                className="position-absolute top-50 end-0 translate-middle-y pe-3"
                style={{ cursor: "pointer", color: "#aaa" }}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </span>
            </div>

            {/* Info Row */}
            <div className="d-flex justify-content-between align-items-top mb-3">
              <small className="text-warning fs-7">
                * Never share the password with others
              </small>
              {
                !register &&
                <small className="text-decoration-underline" style={{ cursor: "pointer", whiteSpace: "nowrap" }}>
                  Forget Password
                </small>
              }
            </div>

            {/* Login Button and Signup */}
            {
              register ?
                <>
                  {/* <button className="btn btn-success w-100 py-2 fw-semibold mb-3">
                    Register
                  </button> */}
                  <StyledWrapper>
                  <div className="button-borders w-100 my-3">
                    <button className="primary-button w-100 py-3"> Register
                    </button>
                  </div>
                </StyledWrapper>
                </>
                :
                //  <button className="btn btn-success w-100 py-2 fw-semibold mb-3">
                //   Login
                // </button>
                <StyledWrapper>
                  <div className="button-borders w-100">
                    <button className="primary-button w-100 py-3"> Login
                    </button>
                  </div>
                </StyledWrapper>
            }

            {/* Divider */}
            {
              !register &&
              <div className="text-center my-3">
                ---------------------------- or ----------------------------
              </div>
            }

            {/* Google Button */}

            {
              !register &&
              <button className="btn btn-light w-100 d-flex align-items-center justify-content-center gap-2 mb-3">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Google_Favicon_2025.svg/500px-Google_Favicon_2025.svg.png"
                  alt="Google"
                  width="20"
                />
                Sign In With Google
              </button>
            }

            {/* Register */}
            {
              register ?
                <>
                  <p className="text-center mb-0">
                    Alredy a User?{" "}
                    <Link to={'/login'} className="text-info text-decoration-underline" style={{ cursor: "pointer" }}>
                      Login
                    </Link>
                  </p>
                </>
                :
                <>
                  <p className="text-center mb-0">
                    Are you a New User?{" "}
                    <Link to={'/register'} className="text-info text-decoration-underline" style={{ cursor: "pointer" }}>
                      Register
                    </Link>
                  </p>
                </>
            }

          </div>

        </div>
      </div>
    </>
  )
}

export default Auth