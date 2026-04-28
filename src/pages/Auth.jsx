import React, { useContext, useState } from 'react'
import AuthBg from '../assets/auth-bg.jpg'
import { FaUser, FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { signupApi, signinApi, googleSigninApi } from '../services/allApi';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from "jwt-decode"
import { authRoleContext } from '../contextApi/AuthContextApi';


function Auth({ register }) {

  const [user, setUser] = useState({
    username: "", email: "", password: ""
  })

  const navigate = useNavigate()

  const { setRole } = useContext(authRoleContext)


  const handleRegister = async () => {
    console.log(user);

    const { username, email, password } = user;

    if (!username || !password || !email) {
      toast.info("Enter Valid Data");
    } else {
      const response = await signupApi(user);
      console.log(response);

      if (response.status === 200) {
        toast.success("Signup Successful");
        setUser({ username: "", email: "", password: "" });
        navigate('/login');
      } else {
        toast.error("Signup failed");
      }
    }
  };


  const handleLogin = async () => {
    const { email, password } = user;
    console.log(user);
    if (!email || !password) {
      toast.info("Enter Valid Inputs");
    } else {
      const response = await signinApi(user);
      console.log(response);
      if (response.status === 200) {
        sessionStorage.setItem('token', response?.data?.token);
        sessionStorage.setItem('uname', response?.data?.username);
        sessionStorage.setItem('dp', response?.data?.profile);
        sessionStorage.setItem('bio', response?.data?.bio);
        sessionStorage.setItem('role', response?.data?.role);
        setRole(response?.data?.role)
        toast.success("Signin Successful");
        setUser({ username: "", email: "", password });
        if (response?.data?.role === "admin") {
          navigate('/admin-dashboard');
        }
        else {
          navigate('/');
        }
      } else {
        toast.error(response?.data);
      }
    }
  };



  const handleGoogleLogin = async (credential) => {
    // console.log(credential)
    const decode_value = jwtDecode(credential?.credential)
    console.log(decode_value)
    const data = { username: decode_value?.given_name, email: decode_value?.email, profile: decode_value?.picture }
    console.log(data)
    const response = await googleSigninApi(data)
    console.log(response)
    if (response.status === 200) {
      toast.success("Signin Successfull")
      sessionStorage.setItem('token', response?.data?.token)
      sessionStorage.setItem('uname', response?.data?.username)
      sessionStorage.setItem('dp', response?.data?.profile)
      sessionStorage.setItem('bio', response?.data?.bio)
      sessionStorage.setItem('role', response?.data?.role)
      setRole(response?.data?.role)
      navigate('/')
    }
    else {
      toast.error("SignIn Failed !!")
    }
  }



  const authStyle = {
    backgroundImage: `url(${AuthBg})`,
    minHeight: "100vh",
    backgroundSize: 'cover',
    backgroundRepeat: "no-repeat",
    backgroundAttachment: "fixed",
    backgroundPosition: "center"
  }


  const StyledWrapper = styled.div`
  .button2 {
    display: inline-block;
    transition: all 0.2s ease-in;
    position: relative;
    overflow: hidden;
    z-index: 1;
    color: #090909;
    padding: 0.7em 1.7em;
    cursor: pointer;
    font-size: 18px;
    border-radius: 0.5em;
    background: #e8e8e8;
  }

  .button2:active {
    color: #666;
  }

  .button2:before {
    content: "";
    position: absolute;
    left: 50%;
    transform: translateX(-50%) scaleY(1) scaleX(1.25);
    top: 100%;
    width: 140%;
    height: 180%;
    background-color: rgba(0, 0, 0, 0.05);
    border-radius: 50%;
    transition: all 0.5s 0.1s cubic-bezier(0.55, 0, 0.1, 1);
    z-index: -1;
  }

  .button2:after {
    content: "";
    position: absolute;
    left: 55%;
    transform: translateX(-50%) scaleY(1) scaleX(1.45);
    top: 180%;
    width: 160%;
    height: 190%;
    background-color: #1f2a3a;
    border-radius: 50%;
    transition: all 0.5s 0.1s cubic-bezier(0.55, 0, 0.1, 1);
    z-index: -1;
  }

  .button2:hover {
    color: #ffffff;
  }

  .button2:hover:before {
    top: -35%;
    background-color: #1f2a3a;
    transform: translateX(-50%) scaleY(1.3) scaleX(0.8);
  }

  .button2:hover:after {
    top: -45%;
    background-color: #818387;
    transform: translateX(-50%) scaleY(1.3) scaleX(0.8);
  }
`;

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
              className="form-control rounded mb-3 py-2"
              placeholder="Email Id" value={user.email}
              onChange={(e) => { setUser({ ...user, email: e.target.value }) }}
            />
            {
              register &&
              <input
                type="username"
                className="form-control rounded mb-3 py-2"
                placeholder="User name" value={user.username}
                onChange={(e) => { setUser({ ...user, username: e.target.value }) }}
              />
            }

            {/* Password */}
            <div className="position-relative mb-2">
              <input
                type={showPassword ? "text" : "password"}
                className="form-control py-2 rounded"
                placeholder="Password" value={user.password}
                onChange={(e) => { setUser({ ...user, password: e.target.value }) }}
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
                    <button
                      onClick={handleRegister}
                      className="button2 w-100 my-3"
                      style={{ height: "50px" }}
                    >
                      Register
                    </button>
                  </StyledWrapper>
                </>
                :
                <StyledWrapper>
                  <button
                    onClick={handleLogin}
                    className="button2 w-100 mb-3"
                    style={{ height: "50px" }}
                  >
                    Login
                  </button>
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
              <div className='w-100 d-flex justify-content-center my-3 text-center'>
                <GoogleLogin width={330}
                  onSuccess={credentialResponse => {
                    handleGoogleLogin(credentialResponse);
                  }}
                  onError={() => {
                    console.log('Login Failed');
                  }}
                />
              </div>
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