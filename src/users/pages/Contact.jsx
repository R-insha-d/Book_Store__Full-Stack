import React from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { FaMapMarkerAlt } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import { IoIosMail } from "react-icons/io";
import { BsFillSendFill } from "react-icons/bs";





function Contact() {
  return (
    <>
      <Header />
      <div className='w-100 py-4' style={{ minHeight: "70vh" }}>
        <h1 className="text-center fs-2">Contacts</h1>
        <div className='d-flex justify-content-center'>
          <p className='w-75' style={{ textAlign: "center" }}>Lorem, ipsum dolor sit amet consectetur adipisicing elit.
            Hic quisquam ratione, nesciunt quasi reprehenderit deleniti
            debitis modi officia eveniet recusandae possimus, nostrum minima
            aut voluptatem eum optio expedita, dignissimos autem.
            Lorem, ipsum dolor sit amet consectetur adipisicing elit.
            Hic quisquam ratione, nesciunt quasi reprehenderit deleniti
            debitis modi officia eveniet recusandae possimus, nostrum minima
            aut voluptatem eum optio expedita, dignissimos autem.</p>
        </div>
        <div className='d-flex justify-content-center align-items-center my-5'>
          <div className='w-75 gap-4 d-flex justify-content-between align-items-center flex-wrap'>
            {/* Address */}
            <div className='d-flex gap-2 justify-content-center align-items-center '>
              <span className='d-flex justify-content-center align-items-center p-2 rounded-circle' style={{ backgroundColor: "rgba(217, 217, 217, 1)", width: "50px", height: "50px" }}><FaMapMarkerAlt size={22} /></span>
              123 Main Street, Apt 4B,<br />Anytown, CA 91234
            </div>
            {/* Phone */}
            <div className='d-flex gap-2 justify-content-center align-items-center '>
              <span className='d-flex justify-content-center align-items-center p-2 rounded-circle' style={{ backgroundColor: "rgba(217, 217, 217, 1)", width: "50px", height: "50px" }}><FaPhoneAlt size={22} /></span>
              +91 9874561230
            </div>
            {/* Mail */}
            <div className='d-flex gap-2 justify-content-center align-items-center '>
              <span className='d-flex justify-content-center align-items-center p-2 rounded-circle' style={{ backgroundColor: "rgba(217, 217, 217, 1)", width: "50px", height: "50px" }}><IoIosMail size={28} /></span>
              Bookstore@gmail.com
            </div>
          </div>
        </div>
        {/* Mail & Map */}
        <div className="container my-5">
          <div className="row justify-content-center align-items-center g-4">

            {/* Form Column */}
            <div className="col-12 col-lg-6">
              <div
                className="text-black rounded p-4 p-md-5 h-100"
                style={{ backgroundColor: "rgba(217, 217, 217, 1)" }}
              >
                <h5 className="text-center mb-4">Send me Message</h5>

                <div className="mx-auto" style={{ maxWidth: "400px" }}>
                  <input
                    type="text"
                    className="form-control rounded mb-3"
                    placeholder="Name"
                  />

                  <input
                    type="email"
                    className="form-control rounded mb-3"
                    placeholder="Email ID"
                  />

                  <textarea
                    className="form-control rounded mb-3"
                    placeholder="Message"
                    style={{ height: "150px" }}
                  ></textarea>

                  <button className="btn btn-dark w-100">
                    Send <BsFillSendFill className="ms-2" />
                  </button>
                </div>
              </div>
            </div>

            {/* Map Column */}
            <div className="col-12 col-lg-6">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3913.032971758471!2d75.78116707481243!3d11.25898478892061!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba65900d568d853%3A0x86dc9f15ee869de3!2sLuminar%20Technolab%20-%20Software%20Training%20Institute%20in%20Calicut!5e0!3m2!1sen!2sin!4v1771478022110!5m2!1sen!2sin"
                width="100%"
                height="100%"
                className="rounded"
                style={{ minHeight: "460px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>

          </div>
        </div>

      </div>
      <Footer />
    </>
  )
}

export default Contact