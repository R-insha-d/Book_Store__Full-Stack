import React from 'react'
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { IoHome } from "react-icons/io5";
import { SiBookstack } from "react-icons/si";
import { FaLock } from "react-icons/fa6";
import { IoIosSettings } from "react-icons/io";
import { HiMenu } from "react-icons/hi";
import base_Url from '../../services/baseUrl';
import { useContext } from 'react';
import { adminContext } from '../../contextApi/ContextApi';





function AdminSidebar() {
    const location = useLocation()
    const [collapse, setCollapse] = useState(false)
    const [username, setUsername] = useState("")
    const [profilelogo, setProfileLogo] = useState("")
    const {adminProfileStatus,setAdminProfileStatus} = useContext(adminContext)


    useEffect(() => {
        if (sessionStorage.getItem('uname')) {
            setUsername(sessionStorage.getItem('uname'))
            setProfileLogo(sessionStorage.getItem('dp'))
        }
        else {
            setUsername("")
        }
    }, [adminProfileStatus])

    return (
        <>
            <div className='' style={{ minHeight: "100%", background: "rgba(239, 246, 255, 1)" }}>
                <div className='d-flex flex-column align-items-center gap-2 py-5'>
                    <img src={profilelogo ? profilelogo.startsWith("https://lh3.googleusercontent.com") ? profilelogo : `${base_Url}/uploadImg/${profilelogo}`
                        :
                        "https://i.guim.co.uk/img/media/dd3acbcaaf6da1b900426ab7ca78bdab3338bf0b/333_91_2292_1376/master/2292.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=7c0e8d567682dde9fb072f573b8f3b85"} style={{ borderRadius: "50%" }} width={"120px"} height={"120px"} alt="" />
                    <h2 className='fs-5'>{username} <button onClick={() => { setCollapse(!collapse) }} className='btn d-md-none' style={{ border: "none", padding: "0px" }}>
                        <HiMenu size={23} />
                    </button></h2>

                    {
                        !collapse &&
                        <div className='my-4'>
                            <div className='d-flex align-items-center gap-2 my-2'>
                                <input type="radio" name="sidebar" id="home" checked={location.pathname === '/admin-dashboard'} />
                                <Link to={'/admin-dashboard'} style={{ textDecoration: "none", color: "black" }}><label htmlFor="home" className='d-flex align-items-center gap-2'><IoHome /> Home</label></Link>
                            </div>
                            <div className='d-flex align-items-center gap-2 my-2'>
                                <input type="radio" name="sidebar" id="home" checked={location.pathname === '/admin-books'} />
                                <Link to={'/admin-books'} style={{ textDecoration: "none", color: "black" }}><label htmlFor="home" className='d-flex align-items-center gap-2'><SiBookstack /> Resources</label></Link>
                            </div>
                            <div className='d-flex align-items-center gap-2 my-2'>
                                <input type="radio" name="sidebar" id="home" checked={location.pathname === '/admin-career'} />
                                <Link to={'/admin-career'} style={{ textDecoration: "none", color: "black" }}><label htmlFor="home" className='d-flex align-items-center gap-2'><FaLock /> Careers</label></Link>
                            </div>
                            <div className='d-flex align-items-center gap-1 my-2'>
                                <input type="radio" name="sidebar" id="home" checked={location.pathname === '/admin-settings'} />
                                <Link to={'/admin-settings'} style={{ textDecoration: "none", color: "black" }}><label htmlFor="home" className='d-flex align-items-center gap-2 ' ><IoIosSettings size={20} /> Settings</label></Link>
                            </div>
                        </div>
                    }
                </div>
            </div>
        </>
    )
}

export default AdminSidebar