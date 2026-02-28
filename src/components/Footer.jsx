import React from 'react'
import { FaArrowRight } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa6";
import { FaHeart } from "react-icons/fa";



function Footer() {
  return (
    <>
      <div className='footer w-100 p-5 text-white bg-black'>
        <div className="row gap-4">
          <div className="col-12 col-md-4">
            <h3>ABOUT US</h3>
            <p className='text-justify'>
              Lorem ipsum dolor sit amet, consectetur adipisicing elit. Excepturi ea deserunt
              assumenda recusandae modi laborum accusamus natus maxime pariatur iusto,
              nesciunt
            </p>
          </div>
          <div className="col-12 col-md-4">
            <h3>NEWS LETTER</h3>
            <p>Stay updated with our latest trends</p>
            <div class="input-group mb-3">
              <input type="text" className="form-control"  style={{borderLeft:"1px solid white",borderTopLeftRadius:"6px",borderBottomLeftRadius:"6px"}} placeholder="Email ID" aria-label="Email ID" aria-describedby="basic-addon2" />
              <button className="input-group-text btn bg-warning " id="basic-addon2"><FaArrowRight /></button>
            </div>
          </div>
          <div className="col-12 col-md-3">
            <h3>FOLLOW US</h3>
            <div className='d-flex justify-content-start gap-2 text-white'>
              <FaInstagram size={18}/>
              <FaFacebook size={18}/>
              <FaXTwitter size={18}/>
              <FaLinkedinIn size={18}/>

            </div>
          </div>
        </div>
      </div>
      <div className='bg-dark text-center text-white p-3'>
        Copyright &copy; 2026 Allrights Reserved | Created and Published <FaHeart color='yellow' /> by Rinshad
      </div>
    </>
  )
}

export default Footer