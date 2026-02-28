import React, { useState } from "react";
import Footer from "../../components/Footer";
import Header from "../components/Header";
import { PiCaretDoubleLeftFill } from "react-icons/pi";
import { FaEye } from "react-icons/fa";
import { CgClose } from "react-icons/cg";
import { FaCamera } from "react-icons/fa";



function ViewBook() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <Header />

      <div className="container my-5 position-relative">
        <div className="row shadow border rounded-4 p-4 bg-white">

          {/* Book Image */}
          <div className="col-12 col-lg-4 text-center mb-4 mb-lg-0">
            <img
              src="/book.jpg"
              className="img-fluid rounded-3 shadow-sm"
              alt="Book"
              style={{ maxHeight: "350px", objectFit: "cover" }}
            />
          </div>

          {/* Book Details */}
          <div className="col-12 col-lg-8">

            <h1 className="fs-2 mb-2 d-flex justify-content-between align-items-center">
              Ikigai: The Japanese Secret to a Long and Happy Life
              <FaEye
                style={{ cursor: "pointer" }}
                size={20}
                color="gray"
                onClick={() => setModalOpen(true)}
              />
            </h1>

            <h5
              className="mb-4"
              style={{ color: "rgba(122, 136, 214, 1)" }}
            >
              - Héctor García, Francesc Miralles
            </h5>

            {/* Info Section */}
            <div className="row g-3 mb-4">
              <div className="col-12 col-md-6 col-xl-4">
                <p><strong>Publisher:</strong> Penguin Life</p>
              </div>
              <div className="col-12 col-md-6 col-xl-4">
                <p><strong>Language:</strong> English</p>
              </div>
              <div className="col-12 col-md-6 col-xl-4">
                <p><strong>No. of pages:</strong> 208</p>
              </div>
              <div className="col-12 col-md-6 col-xl-4">
                <p><strong>Seller Mail:</strong> maxwell@gmail.com</p>
              </div>
              <div className="col-12 col-md-6 col-xl-4">
                <p><strong>Real Price:</strong> $15</p>
              </div>
              <div className="col-12 col-md-6 col-xl-4">
                <p><strong>ISBN:</strong> 978-0143130727</p>
              </div>
            </div>

            {/* Description */}
            <div className="mb-4">
              <p style={{ textAlign: "justify" }}>
                Ikigai is a Japanese concept that combines the words "iki" (life)
                and "gai" (worth)...
              </p>
            </div>

            {/* Buttons */}
            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-lg-end">
              <button className="btn btn-primary d-flex align-items-center gap-2">
                <PiCaretDoubleLeftFill />
                Back
              </button>
              <button className="btn btn-success">
                Buy $15
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* ✅ Custom Modal */}
      {modalOpen && (
        <>
          {/* Backdrop */}
          <div
            className="position-fixed top-0 start-0 w-100 vh-100 bg-dark"
            style={{ opacity: 0.6, zIndex: 1040 }}
            onClick={() => setModalOpen(false)}
          ></div>

          {/* Modal Content */}
          <div
            className="position-fixed top-50 start-50 translate-middle bg-white  rounded-4 shadow"
            style={{ zIndex: 1050, width: "90%", maxWidth: "500px" }}
          >
           <div className="py-3 px-3 d-flex justify-content-between align-items-center " style={{background:"rgba(30, 41, 57, 1)",borderTopLeftRadius:"10px",borderTopRightRadius:"10px"}}>
             <h4 className="text-white fs-7 mt-2">Book Photos</h4> <button className="btn" onClick={() => setModalOpen(false)}><CgClose color="white"/></button>
           </div>
            <div className="w-100 p-3 gap-2 d-flex justify-content-start align-items-center" style={{color:"rgba(102, 124, 246, 1)"}}>
            <FaCamera /> Camera click of the book in the hand of seller
            </div>
            <div className="d-flex justify-content-center align-items-center">
              <img src="/book.jpg" className="mt-3 mb-5" alt="" style={{ maxHeight: "350px", objectFit: "cover" }}/>
            </div>

          </div>
        </>
      )}

      <Footer />
    </>
  );
}

export default ViewBook;