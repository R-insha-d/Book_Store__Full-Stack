import React from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import Footer from '../../components/Footer'
import { useState } from 'react'
import { MdDelete } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";



function CareerList() {
  const [jobStatus, setJobStatus] = useState(true)
  const [applicationStatus, setApplicationStaus] = useState(false)
  return (
    <>
      <AdminHeader />

      <div className="container-fluid">
        <div className="row" style={{ minHeight: "70vh" }}>

          {/* Sidebar */}
          <div className="col-12 col-md-3 col-lg-2 p-0">
            <AdminSidebar />
          </div>

          {/* Main Content */}
          <div className="col-12 col-md-9 col-lg-10">
            <div className="p-3">
              <h1 className='text-center fs-2'>Career</h1>
              {/* Tabs */}
              <div className='w-100 my-5 d-flex justify-content-center align-items-center'>
                <button onClick={() => { setJobStatus(true); setApplicationStaus(false) }}
                  className='px-3 py-2 bg-white' style={jobStatus ? { borderTop: "2px solid black", borderLeft: "2px solid black", borderRight: "2px solid black", borderBottom: "none" } : { borderTop: "none", borderLeft: "none", borderRight: "none", borderBottom: "2px solid black", color: "rgba(43, 85, 252, 1)" }}>Job Post</button>
                <button onClick={() => { setJobStatus(false); setApplicationStaus(true) }} className='px-3 py-2 bg-white' style={jobStatus ? { borderTop: "none", borderLeft: "none", borderRight: "none", borderBottom: "2px solid black", color: "rgba(43, 85, 252, 1)" } : { borderTop: "2px solid black", borderLeft: "2px solid black", borderRight: "2px solid black", borderBottom: "none" }}>View Application</button>
              </div>
              {
                jobStatus &&
                <>
                  <div className='w-100 d-flex justify-content-start gap-1 my-5 '>
                    <input type="search" placeholder='Job Title ' className='form-control rounded' style={{ width: "350px" }} /> <button className='btn text-white' style={{ background: "rgba(50, 126, 50, 1)" }}>Search</button>
                  </div>
                  <div className="my-5">
                    <div className="card shadow-sm">
                      <div className="card-body">

                        <div className="row">

                          {/* Column 1 - All Content */}
                          <div className="col-12 col-md-10">

                            <h5 className="mb-2">Job Title</h5>
                            <hr className="mt-0" />

                            {/* Location */}
                            <div className="mb-3 d-flex align-items-center gap-2">
                              <FaLocationDot size={20} color="rgba(43, 85, 252, 1)" />
                              <span>Location</span>
                            </div>

                            {/* Job Details */}
                            <div className="mb-3">
                              <p className="mb-1"><strong>Job Type:</strong> Senior Level</p>
                              <p className="mb-1"><strong>Salary:</strong> 10 lakhs</p>
                              <p className="mb-1"><strong>Qualification:</strong> M-Tech / B-Tech / BCA / MCA</p>
                              <p className="mb-1"><strong>Experience:</strong> 5-7</p>
                            </div>

                            {/* Description */}
                            <div>
                              <p className="fw-semibold mb-1">Description :</p>
                              <p className="mb-0">
                                Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                                Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,
                                when an unknown printer took a galley of type and scrambled it to make a type specimen book.
                                It has survived not only five centuries, but also the leap into electronic typesetting,
                                remaining essentially unchanged.
                              </p>
                            </div>

                          </div>

                          {/* Column 2 - Delete Button Only */}
                          <div className="col-12 col-md-2 d-flex justify-content-md-start mt-3 mt-md-0"
                          >
                            <button className="btn btn-danger ms-auto ms-md-0 d-flex align-items-center gap-2" style={{ height: "40px" }}>
                              Delete <MdDelete size={20} />
                            </button>
                          </div>

                        </div>

                      </div>
                    </div>
                  </div>
                </>
              }
              {
                applicationStatus &&
                <>
                  <div className='w-100 d-flex justify-content-start gap-1 my-5 '>
                    <input type="search" placeholder='Job Title ' className='form-control rounded' style={{ width: "350px" }} /> <button className='btn text-white' style={{ background: "rgba(50, 126, 50, 1)" }}>Search</button>
                  </div>
                  <div className='over overflow-scroll overflow-x-auto' >
                  <table class="table table-bordered table-hover">
                    <thead>
                      <tr>
                        <th style={{ background: "rgba(43, 85, 252, 1)", color: "white", whiteSpace: "nowrap" }}>SL : No</th>
                        <th style={{ background: "rgba(43, 85, 252, 1)", color: "white" }}>Job Title</th>
                        <th style={{ background: "rgba(43, 85, 252, 1)", color: "white" }}>Name</th>
                        <th style={{ background: "rgba(43, 85, 252, 1)", color: "white" }}>Qualification</th>
                        <th style={{ background: "rgba(43, 85, 252, 1)", color: "white" }}>Email</th>
                        <th style={{ background: "rgba(43, 85, 252, 1)", color: "white" }}>Phone</th>
                        <th style={{ background: "rgba(43, 85, 252, 1)", color: "white", whiteSpace: "nowrap" }}>Cover Letter</th>
                        <th style={{ background: "rgba(43, 85, 252, 1)", color: "white" }}>Resume</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td>1</td>
                        <td>Jr Software Engineer</td>
                        <td>Rinshad</td>
                        <td>BCA</td>
                        <td>rinshad@gmail.com</td>
                        <td>9865654545</td>
                        <td>Lorem ipsum dolor sit amet consectetur adipisicing elit.</td>
                        <td>Rinshad's Resume</td>
                      </tr>

                    </tbody>
                  </table>
                </div>
            </>
              }
          </div>
        </div>

      </div>
    </div >

      <Footer />
    </>
  )
}

export default CareerList