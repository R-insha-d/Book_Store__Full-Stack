import React from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import Footer from '../../components/Footer'
import { useState, useEffect } from 'react'
import { getAdminAllUsersApi, getAllAdminBooksApi, getAdminApprovedBooksApi } from '../../services/allApi'
import base_Url from '../../services/baseUrl'
import { toast } from 'react-toastify'


function BookList() {

  const [bookStatus, setBookStatus] = useState(true)
  const [userStatus, setUserStatus] = useState(false)
  const [allBooks, setAllBooks] = useState([])
  const [allUsers, setUsers] = useState([])

  useEffect(() => {
    if (bookStatus) {
      getBookList()
    }
    if (userStatus) {
      getUserList()
    }
  }, [userStatus])

  // get All Books
  const getBookList = async () => {
    const response = await getAllAdminBooksApi()
    if (response.status === 200) {
      console.log(response?.data)
      setAllBooks(response?.data)
    }
    else {
      console.log(response)
    }
  }

  // get User's List
  const getUserList = async () => {
    const response = await getAdminAllUsersApi()
    if (response.status === 200) {
      console.log(response?.data)
      setUsers(response?.data)
    }
    else {
      console.log(response)
    }
  }

  // Approve Book
  const getAdminApproveBooks = async (id) => {
    const response = await getAdminApprovedBooksApi(id)
    if(response.status === 200){
      getBookList()
      toast.success("Book Approved !!")
      console.log(response)
    }
    else{
      console.log(response);
      toast.error(("Something Went Wrong !!"))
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
              <h1 className='text-center fs-2'>Resources</h1>
              {/* Tabs */}
              <div className='w-100 my-5 d-flex justify-content-center align-items-center'>
                <button onClick={() => { setBookStatus(true); setUserStatus(false) }}
                  className='px-3 py-2 bg-white' style={bookStatus ? { borderTop: "2px solid black", borderLeft: "2px solid black", borderRight: "2px solid black", borderBottom: "none", color: "rgba(43, 85, 252, 1)" } : { borderTop: "none", borderLeft: "none", borderRight: "none", borderBottom: "2px solid black" }}>All Books</button>
                <button onClick={() => { setBookStatus(false); setUserStatus(true) }} className='px-3 py-2 bg-white' style={userStatus ? { borderTop: "2px solid black", borderLeft: "2px solid black", borderRight: "2px solid black", borderBottom: "none", color: "rgba(43, 85, 252, 1)" } : { borderTop: "none", borderLeft: "none", borderRight: "none", borderBottom: "2px solid black" }}>Users</button>
              </div>
            </div>
            {
              bookStatus &&
              <>
                {/* All books Cards */}
                {
                  allBooks?.length > 0 ?
                    <>
                      <div className='w-100 my-3 p-4 d-flex flex-wrap justify-content-center gap-4'>
                        {
                          allBooks.map(item => (

                            <div class="card shadow border-0 " style={{ width: "16rem" }}>
                              <img src={item?.image} style={{ height: "200px" }} class="card-img-top" alt="..." />
                              <div class="card-body text-center">
                                <h5 class="card-title" style={{ color: "#023dff" }}>{item?.title}</h5>
                                <p class="card-text">{item?.abstract.slice(0, 15)}...</p>
                                <h5 class="card-price">&#x20B9;{item?.price}</h5>
                                {
                                  item?.status === "pending" ?
                                    <button onClick={()=>{getAdminApproveBooks(item?._id)}} className='w-100 btn btn-outline-success mt-3'>Approve</button>
                                    :
                                    <div className=''>
                                      <img src="https://www.shutterstock.com/image-vector/green-stamp-indicates-approval-on-600nw-2676891823.jpg" width={100} alt="" />
                                    </div>
                                }
                              </div>
                            </div>


                          ))
                        }
                      </div>
                    </>
                    :
                    <h2 className='text-center text-danger'>No books available!</h2>
                }
              </>
            }
            {/* user */}
            {
              userStatus &&
              <>
                <div className='w-100 my-3 p-4 d-flex flex-wrap justify-content-center gap-4'>
                  {
                    allUsers.length > 0 ?
                      <>
                        {
                          allUsers.map(item => (
                            <div class="row g-4 d-flex justify-content-center">

                              <div class="col-md-4" style={{ maxWidth: "380px", width: "100%" }}>
                                <div class="card custom-card border rounded-3">
                                  <div class="card-body">
                                    <p class="text-danger small mb-3">
                                      ID: {item?._id}
                                    </p>
                                    <div class="d-flex align-items-center gap-3">
                                      <img src={item.profile ? item.profile.startsWith("https://lh3.googleusercontent.com") ? item.profile : `${base_Url}/uploadImg/${item.profile}`
                                        :
                                        "https://i.guim.co.uk/img/media/dd3acbcaaf6da1b900426ab7ca78bdab3338bf0b/333_91_2292_1376/master/2292.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=7c0e8d567682dde9fb072f573b8f3b85"} width="100" height="100" style={{borderRadius:"50%",borderStyle:"dashed"}} alt="" />
                                      <div>
                                        <h5 class="text-primary mb-1">{item?.username}</h5>
                                        <p class="mb-0 text-dark">{item?.email}</p>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>

                            </div>
                          ))
                        }
                      </>
                      :
                      <h2 className='text-center text-danger'>No users available!</h2>
                  }
                </div>
              </>
            }

          </div>
        </div>
      </div>

      <Footer />
    </>
  )
}

export default BookList