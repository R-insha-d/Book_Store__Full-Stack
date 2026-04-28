import React, { useState ,useEffect} from "react";
import { useParams } from "react-router-dom";
import Footer from "../../components/Footer";
import Header from "../components/Header";
import { PiCaretDoubleLeftFill } from "react-icons/pi";
import { FaEye } from "react-icons/fa";
import { CgClose } from "react-icons/cg";
import { FaCamera } from "react-icons/fa";
import { getBookByIdApi , purchaseBoookApi} from "../../services/allApi";
import { loadStripe } from "@stripe/stripe-js";
import { toast } from "react-toastify";



function ViewBook() {
  const [modalOpen, setModalOpen] = useState(false);

  const [bookData, setBookData] = useState({})
  const {id}=useParams()
  console.log(id)

  useEffect(()=>{
    if(sessionStorage.getItem('token')){
      getBookData()
    }
  },[])   

  const getBookData=async()=>{
    const response=await getBookByIdApi(id)
    console.log(response)
    if (response.status===200){
      setBookData(response?.data)
    }
  }

  const handlePayment=async()=>{
    const srtipe = await loadStripe("pk_test_51TPEUIITHBPI3Q85fWBdfGRHh2A7Vxg0FzVWPMVGeIQRAVJHjUFWmdkBEstQ9B5OVDO2WXk3IMHP0ntVB8Fced4o00GHKkpZfQ")
    const response = await purchaseBoookApi(bookData)
    if(response.status===200){
      if(response.data?.checkoutPayment){
        window.location.href=response.data?.checkoutPayment
      }
      else{
        toast.warning("Payment Gateway Failed !!")
      }
    }
    else{
      toast.error("Something Went Wrong !!")
    }
  }

  return (
    <>
      <Header />

      <div className="container my-5 position-relative">
        <div className="row shadow border rounded-4 p-4 bg-white">

          {/* Book Image */}
          <div className="col-12 col-lg-4 text-center mb-4 mb-lg-0">
            <img
              src={bookData?.image}
              className="img-fluid rounded-3 shadow-sm"
              alt="Book"
              style={{ maxHeight: "350px", objectFit: "cover" }}
            />
          </div>

          {/* Book Details */}
          <div className="col-12 col-lg-8">

            <h1 className="fs-2 mb-2 d-flex justify-content-between align-items-center">
              {bookData.title}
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
              - {bookData.author}
            </h5>

            {/* Info Section */}
            <div className="row g-3 mb-4">
              <div className="col-12 col-md-6 col-xl-4">
                <p><strong>Publisher:</strong> {bookData?.publisher}</p>
              </div>
              <div className="col-12 col-md-6 col-xl-4">
                <p><strong>Language:</strong> {bookData?.language}</p>
              </div>
              <div className="col-12 col-md-6 col-xl-4">
                <p><strong>No. of pages:</strong> {bookData?.noOfPages}</p>
              </div>
              <div className="col-12 col-md-6 col-xl-4">
                <p><strong>Seller Mail:</strong> {bookData?.userMail}</p>
              </div>
              <div className="col-12 col-md-6 col-xl-4">
                <p><strong>Real Price:</strong> ${bookData?.price}</p>
              </div>
              <div className="col-12 col-md-6 col-xl-4">
                <p><strong>ISBN:</strong> {bookData?.isbn}</p>
              </div>
            </div>

            {/* Description */}
            <div className="mb-4">
              <p style={{ textAlign: "justify" }}>
                {bookData?.abstract}
              </p>
            </div>

            {/* Buttons */}
            <div className="d-flex flex-column flex-sm-row gap-3 justify-content-lg-end">
              <button className="btn btn-primary d-flex align-items-center gap-2">
                <PiCaretDoubleLeftFill />
                Back
              </button>
              <button onClick={handlePayment} className="btn btn-success">
                Buy ${bookData.discountPrice}
              </button>
            </div>

          </div>
        </div>
      </div>

      {/*  Custom Modal */}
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