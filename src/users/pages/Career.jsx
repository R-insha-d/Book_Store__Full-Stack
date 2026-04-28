import React, { useEffect } from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { BsArrowUpRightSquareFill } from "react-icons/bs";
import { FaLocationDot } from "react-icons/fa6";
import { BsFillArrowUpRightSquareFill } from "react-icons/bs";
import { useState } from 'react';
import { useRef } from 'react';
import { CgClose } from "react-icons/cg";
import { getAllCareerListApi, applyJobPostApi } from '../../services/allApi';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';


function Career() {
  const navigate = useNavigate()
  const fileInputRef = useRef()

  const [modalOpen, setModalOpen] = useState(false);
  const [loginStatus, setLoginStatus] = useState(false)
  const [careerList, setCareerList] = useState([])
  const [searchKey, setSearchKey] = useState("")
  const [careerData, setCareerData] = useState({
    fullname: "",
    qualification: "",
    email: "",
    phone: "",
    coverletter: "",
    resume: "",
    jobId: "",
    jobTitle: ""
  })

  useEffect(() => {
    if (sessionStorage.getItem('token')) {
      setLoginStatus(sessionStorage.getItem('token'))
      getCareerList()
    }
    else {
      setLoginStatus("")
    }
  }, [searchKey])


  const getCareerList = async () => {
    const response = await getAllCareerListApi(searchKey)
    if (response.status === 200) {
      console.log(response)
      setCareerList(response.data)
    }
    else {
      console.log(response)
    }
  }

  const openModal = (id, title) => {
    setModalOpen(true)
    setCareerData({ ...careerData, jobId: id, jobTitle: title })
  }

  const handleSubmit = async () => {
    console.log(careerData)
    const { fullname, qualification, email, phone, coverletter, resume, jobId, jobTitle } = careerData
    if (!fullname || !qualification || !email || !phone || !coverletter || !resume || !jobId || !jobTitle) {
      toast.warning("Enter Valid Data !!")
    }
    else {
      const formData = new FormData()
      for (let i in careerData) {
        formData.append(i, careerData[i])
      }
      const response = await applyJobPostApi(formData)
      if (response.status === 200) {
        toast.success("Application Sended !!")
        handleReset()
        setModalOpen(false)
      }
      else {
        toast.error("Something Went Wrong !!")
        console.log(response)
        if (response.data) {
          toast.info(response.data)
        }
      }
    }
  }
  const handleReset = () => {
    setCareerData({
      fullname: "",
      qualification: "",
      email: "",
      phone: "",
      coverletter: "",
      resume: ""
    })
    fileInputRef.current.value=""
  }


  return (
    <>
      <Header />
      <div className='w-100 py-4' style={{ minHeight: "70vh" }}>
        <h1 className="text-center fs-2">Career</h1>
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
        {
          loginStatus ?
            <>
              <div className='container'>
                <h1 className="text-start fs-4">Current Openings</h1>
                <div className='w-100 py-5 d-flex justify-content-center'>
                  <div className='w-50 d-flex justify-content-center text-center bg-success'>
                    <input type="search" onChange={(e) => { setSearchKey(e.target.value) }} placeholder='Job Title' className='form-control' />
                    {/* <button className='btn bg-success text-white'>Search</button> */}
                  </div>
                </div>
              </div>

              <div className="container my-5">
                {
                  careerList.length > 0 ?
                    <>
                      {
                        careerList.map(career => (
                          <div className="card shadow-sm mb-4">
                            <div className="card-body">

                              <div className="row">

                                {/* Column 1 - All Content */}
                                <div className="col-12 col-md-10">

                                  <h5 className="mb-2">{career.title}</h5>
                                  <hr className="mt-0" />

                                  {/* Location */}
                                  <div className="mb-3 d-flex align-items-center gap-2">
                                    <FaLocationDot size={20} color="rgba(43, 85, 252, 1)" />
                                    <span>{career?.location}</span>
                                  </div>

                                  {/* Job Details */}
                                  <div className="mb-3">
                                    <p className="mb-1"><strong>Job Type:</strong> {career?.jobType}</p>
                                    <p className="mb-1"><strong>Salary:</strong> {career?.salary}</p>
                                    <p className="mb-1"><strong>Qualification:</strong> {career?.qualification}</p>
                                    <p className="mb-1"><strong>Experience:</strong> {career?.experience}</p>
                                  </div>

                                  {/* Description */}
                                  <div>
                                    <p className="fw-semibold mb-1">Description :</p>
                                    <p className="mb-0">
                                      {career?.description}
                                    </p>
                                  </div>

                                </div>

                                {/* Column 2 - Delete Button Only */}
                                <div className="col-12 col-md-2 d-flex justify-content-md-start mt-3 mt-md-0"
                                >
                                  <button onClick={() => openModal(career?._id, career?.title)} className="btn ms-auto ms-md-0 d-flex align-items-center text-white gap-2" style={{ height: "40px", background: "rgba(20, 58, 196, 1)" }}>
                                    Apply <BsFillArrowUpRightSquareFill size={20} />
                                  </button>
                                </div>

                              </div>

                            </div>
                          </div>
                        ))
                      }
                    </>
                    :
                    <h2 className='text-center text-danger'>No Job Post Available !!</h2>
                }

              </div>
            </>
            :
            <div className='w-100 py-4' style={{ minHeight: "70vh" }}>
              <div className='w-100 d-flex justify-content-center align-items-center '>
                <img src="https://assets-v2.lottiefiles.com/a/e5d64090-1171-11ee-81f7-57cf563b5846/tZhgVchaxs.gif" width={"30%"} alt="" />
              </div>
              <p className="text-center fs-4">
                Please <Link to="/login" style={{ textDecoration: "none", color: "blue" }}>Login</Link> to View the Collections
              </p>
            </div>
        }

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
              className="position-fixed top-50 start-50 translate-middle bg-white rounded-4 shadow"
              style={{
                zIndex: 1050,
                width: "95%",
                maxWidth: "800px",
              }}
            >
              {/* Header */}
              <div
                className="py-3 px-4 d-flex justify-content-between align-items-center"
                style={{
                  background: "rgba(30, 41, 57, 1)",
                  borderTopLeftRadius: "16px",
                  borderTopRightRadius: "16px",
                }}
              >
                <h4 className="text-white m-0">Application Form</h4>
                <button
                  className="btn p-0"
                  onClick={() => setModalOpen(false)}
                >
                  <CgClose color="white" size={22} />
                </button>
              </div>

              {/* Body */}
              <div className="p-4">
                <form>
                  <div className="row g-3">
                    {/* Full Name */}
                    <div className="col-12 col-md-6">
                      <input
                        value={careerData.fullname} onChange={(e) => { setCareerData({ ...careerData, fullname: e.target.value }) }}
                        type="text"
                        className="form-control rounded"
                        placeholder="Full name"
                      />
                    </div>

                    {/* Qualification */}
                    <div className="col-12 col-md-6">
                      <input
                        value={careerData.qualification} onChange={(e) => { setCareerData({ ...careerData, qualification: e.target.value }) }}
                        type="text"
                        className="form-control rounded"
                        placeholder="Qualification"
                      />
                    </div>

                    {/* Email */}
                    <div className="col-12 col-md-6">
                      <input
                        value={careerData.email} onChange={(e) => { setCareerData({ ...careerData, email: e.target.value }) }}
                        type="email"
                        className="form-control rounded"
                        placeholder="Email ID"
                      />
                    </div>

                    {/* Phone */}
                    <div className="col-12 col-md-6">
                      <input
                        value={careerData.phone} onChange={(e) => { setCareerData({ ...careerData, phone: e.target.value }) }}
                        type="tel"
                        className="form-control rounded"
                        placeholder="Phone"
                      />
                    </div>

                    {/* Cover Letter */}
                    <div className="col-12">
                      <textarea
                        value={careerData.coverletter} onChange={(e) => { setCareerData({ ...careerData, coverletter: e.target.value }) }}
                        className="form-control rounded"
                        rows="4"
                        placeholder="Cover Letter"
                      ></textarea>
                    </div>

                    {/* File Upload */}
                    <div className="col-12">
                      <input
                        ref={fileInputRef}
                        onChange={(e) => { setCareerData({ ...careerData, resume: e.target.files[0] }) }}
                        type="file"
                        className="form-control rounded"
                      />
                    </div>

                    {/* Buttons */}
                    <div className="col-12 d-flex justify-content-end gap-3 mt-3 flex-wrap">
                      <button
                        onClick={handleReset}
                        type="reset"
                        className="btn px-4"
                        style={{
                          backgroundColor: "#E2B675",
                          color: "#fff",
                        }}
                      >
                        Reset
                      </button>

                      <button
                        onClick={handleSubmit}
                        type="button"
                        className="btn px-4"
                        style={{
                          backgroundColor: "#2E7D32",
                          color: "#fff",
                        }}
                      >
                        Submit
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </>
        )}
      </div>
      <Footer />
    </>
  )
}

export default Career