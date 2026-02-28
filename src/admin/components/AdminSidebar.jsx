import React from 'react'
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { IoHome } from "react-icons/io5";
import { SiBookstack } from "react-icons/si";
import { FaLock } from "react-icons/fa6";
import { IoIosSettings } from "react-icons/io";
import { HiMenu } from "react-icons/hi";






function AdminSidebar() {
    const location = useLocation()
    const [collapse, setCollapse] = useState(false)
    return (
        <>
            <div className='' style={{ minHeight: "100%", background: "rgba(239, 246, 255, 1)" }}>
                <div className='d-flex flex-column align-items-center gap-2 py-5'>
                    <img src="https://png.pngtree.com/png-vector/20231019/ourmid/pngtree-user-profile-avatar-png-image_10211467.png" width={"55%"} alt="" />
                    <h2 className='fs-5'>Rinshad K <button onClick={() => { setCollapse(!collapse) }} className='btn d-md-none' style={{border:"none" ,padding:"0px"}}>
                        <HiMenu size={23}/>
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