import React, { useEffect } from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import Footer from '../../components/Footer'
import { useState } from 'react'
import { MdDelete } from "react-icons/md";
import { FaLocationDot } from "react-icons/fa6";
import AddJobPost from '../components/AddJobPost'
import { getAllJopPostApi, deleteJobPostApi, getApplicationListApi } from '../../services/allApi'
import { useContext } from 'react'
import { addCareerContext } from '../../contextApi/ContextApi'
import { toast } from 'react-toastify'




function CareerList() {
  const [jobStatus, setJobStatus] = useState(true)
  const [applicationStatus, setApplicationStaus] = useState(false)
  const [jobList, setJobList] = useState([])
  const [searchKey, setSearchKey] = useState("")
  const [applicationData, setApplicationData] = useState([])

  const { addCareerStatus } = useContext(addCareerContext)



  useEffect(() => {
    if(jobStatus){
      getJobList()
    }
    if(applicationStatus){
      applicationList()
    }
  }, [searchKey, addCareerStatus, applicationStatus])


  const getJobList = async () => {
    const response = await getAllJopPostApi(searchKey)
    // console.log(searchKey)
    if (response.status === 200) {
      // console.log(response.data)
      setJobList(response.data)
    }
    else {
      console.log(response)
    }
  }

  const applicationList = async () => {
    const respone = await getApplicationListApi()
    if (respone.status === 200) {
      setApplicationData(respone.data)
    }
    else {
      console.log(respone.data)
    }
  }

  const handleDeleteJobPost = async (id) => {
    const response = await deleteJobPostApi(id)
    if (response.status === 200) {
      getJobList()
      toast.success("Post Deletion Successful")
    }
    else {
      toast.error("Something Went Wrong !!")
      console.log(response)
    }
  }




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
                <button onClick={() => { setJobStatus(false); setApplicationStaus(true)}} className='px-3 py-2 bg-white' style={jobStatus ? { borderTop: "none", borderLeft: "none", borderRight: "none", borderBottom: "2px solid black", color: "rgba(43, 85, 252, 1)" } : { borderTop: "2px solid black", borderLeft: "2px solid black", borderRight: "2px solid black", borderBottom: "none" }}>View Application</button>
              </div>
              {
                jobStatus &&
                <>
                  <div className='w-100 d-flex d-flex-wrap justify-content-between gap-1' style={{ height: "40px" }}>
                    <div className='w-100 d-flex justify-content-start gap-1'>
                      <input onChange={(e) => setSearchKey(e.target.value)} type="search" placeholder='Job Title ' value={searchKey} className='form-control rounded' style={{ width: "350px" }} />
                      <button className='btn text-white' style={{ background: "rgba(50, 126, 50, 1)" }}>Search</button>

                    </div>
                    <AddJobPost style={{ background: "rgba(50, 126, 50, 1)" }} />
                  </div>
                  <div className="my-5">

                    {
                      jobList.length > 0 ?
                        <>
                          {
                            jobList.map(job => (
                              <div className="card shadow-sm my-3">
                                <div className="card-body">
                                  <div className="row">

                                    {/* Column 1 - All Content */}
                                    <div className="col-12 col-md-10">

                                      <h5 className="mb-2">{job.title}</h5>
                                      <hr className="mt-0" />

                                      {/* Location */}
                                      <div className="mb-3 d-flex align-items-center gap-2">
                                        <FaLocationDot size={20} color="rgba(43, 85, 252, 1)" />
                                        <span>{job.location}</span>
                                      </div>

                                      {/* Job Details */}
                                      <div className="mb-3">
                                        <p className="mb-1"><strong>Job Type:</strong> {job.jobType}</p>
                                        <p className="mb-1"><strong>Salary:</strong> {job.salary}</p>
                                        <p className="mb-1"><strong>Qualification:</strong> {job.qualification}</p>
                                        <p className="mb-1"><strong>Experience:</strong> {job.experience}</p>
                                      </div>

                                      {/* Description */}
                                      <div>
                                        <p className="fw-semibold mb-1">Description :</p>
                                        <p className="mb-0">
                                          {job.description}
                                        </p>
                                      </div>

                                    </div>

                                    {/* Column 2 - Delete Button Only */}
                                    <div className="col-12 col-md-2 d-flex justify-content-md-start mt-3 mt-md-0"
                                    >
                                      <button onClick={() => { handleDeleteJobPost(job?._id) }} className="btn btn-danger ms-auto ms-md-0 d-flex align-items-center gap-2" style={{ height: "40px" }}>
                                        Delete <MdDelete size={20} />
                                      </button>
                                    </div>

                                  </div>

                                </div>
                              </div>
                            ))
                          }
                        </>
                        :
                        <h2 className='text-center text-danger'>No Job Post Available !</h2>
                    }



                  </div>
                </>
              }
              {
                applicationStatus &&
                <>
                  <div className='w-100 d-flex justify-content-start gap-1 my-5 '>
                    <input type="search" placeholder='Job Title ' className='form-control rounded' style={{ width: "350px" }} /> <button className='btn text-white' style={{ background: "rgba(50, 126, 50, 1)" }}>Search</button>
                  </div>
                  <div className="over overflow-scroll overflow-x-auto">
                    {applicationData.length > 0 ? (
                      <table className="table table-bordered table-hover">
                        <thead>
                          <tr>
                            <th style={{ background: "rgba(43, 85, 252, 1)", color: "white" }}>
                              SL : No
                            </th>
                            <th style={{ background: "rgba(43, 85, 252, 1)", color: "white" }}>
                              Job Title
                            </th>
                            <th style={{ background: "rgba(43, 85, 252, 1)", color: "white" }}>
                              Name
                            </th>
                            <th style={{ background: "rgba(43, 85, 252, 1)", color: "white" }}>
                              Qualification
                            </th>
                            <th style={{ background: "rgba(43, 85, 252, 1)", color: "white" }}>
                              Email
                            </th>
                            <th style={{ background: "rgba(43, 85, 252, 1)", color: "white" }}>
                              Phone
                            </th>
                            <th
                              style={{
                                background: "rgba(43, 85, 252, 1)",
                                color: "white",
                                whiteSpace: "nowrap",
                              }}
                            >
                              Cover Letter
                            </th>
                            <th style={{ background: "rgba(43, 85, 252, 1)", color: "white" }}>
                              Resume
                            </th>
                          </tr>
                        </thead>

                        <tbody>
                          {applicationData.map((application, index) => (
                            <tr>
                              <td>{index + 1}</td>
                              <td>{application.jobTitle}</td>
                              <td>{application.name}</td>
                              <td>{application.qualification}</td>
                              <td>{application.email}</td>
                              <td>{application.phone}</td>
                              <td>{application.coverLetter}</td>
                              <td>
                                <a
                                  href={application.resume}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                >
                                  View Resume
                                </a>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : (
                      <h2 className="text-center text-danger">No Applications !!</h2>
                    )}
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