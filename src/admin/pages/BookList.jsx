import React from 'react'
import AdminHeader from '../components/AdminHeader'
import AdminSidebar from '../components/AdminSidebar'
import Footer from '../../components/Footer'
import { useState } from 'react'

function BookList() {
  const [bookStatus, setBookStatus] = useState(true)
  const [usertatus, setUserStatus] = useState(false)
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
                  className='px-3 py-2 bg-white' style={bookStatus ? { borderTop: "2px solid black", borderLeft: "2px solid black", borderRight: "2px solid black", borderBottom: "none" } : { borderTop: "none", borderLeft: "none", borderRight: "none", borderBottom: "2px solid black", color: "rgba(43, 85, 252, 1)" }}>All Books</button>
                <button onClick={() => { setBookStatus(false); setUserStatus(true) }} className='px-3 py-2 bg-white' style={usertatus ? { borderTop: "2px solid black", borderLeft: "2px solid black", borderRight: "2px solid black", borderBottom: "none" } : { borderTop: "none", borderLeft: "none", borderRight: "none", borderBottom: "2px solid black", color: "rgba(43, 85, 252, 1)" }}>Users</button>
              </div>
            </div>
            {
              bookStatus &&
              <>
                {/* All books Cards */}
                <div className='w-100 my-3 p-4 d-flex flex-wrap justify-content-center gap-4'>
                  <div class="card shadow border-0 " style={{ width: "16rem" }}>
                    <img src="https://cdn.kobo.com/book-images/d7b259d7-270f-40f4-9fa4-4cf24f912687/1200/1200/False/the-hunger-games-trilogy.jpg" style={{ height: "200px" }} class="card-img-top" alt="..." />
                    <div class="card-body text-center">
                      <h5 class="card-title" style={{ color: "#023dff" }}>Card title</h5>
                      <p class="card-text">Some quick example...</p>
                      <h5 class="card-price">$19</h5>
                      <button className='w-100 btn btn-outline-success mt-3'>Approve</button>
                    </div>
                  </div>
                  <div class="card shadow border-0 " style={{ width: "16rem" }}>
                    <img src="https://www.wavy.com/wp-content/uploads/sites/3/2019/10/AP19277543454386.jpg?w=1280" style={{ height: "200px" }} class="card-img-top" alt="..." />
                    <div class="card-body text-center">
                      <h5 class="card-title" style={{ color: "#023dff" }}>Card title</h5>
                      <p class="card-text">Some quick example...</p>
                      <h5 class="card-price">$19</h5>
                      <button className='w-100 btn btn-outline-success mt-3'>Approve</button>
                    </div>
                  </div>
                  <div class="card shadow border-0 " style={{ width: "16rem" }}>
                    <img src="https://m.media-amazon.com/images/M/MV5BMWI1OGM4YjQtNmIxNi00YmE2LWJkNTAtY2Q0YjU4NTI5NWQyXkEyXkFqcGc@._V1_.jpg" style={{ height: "200px" }} class="card-img-top" alt="..." />
                    <div class="card-body text-center">
                      <h5 class="card-title" style={{ color: "#023dff" }}>Card title</h5>
                      <p class="card-text">Some quick example...</p>
                      <h5 class="card-price">$19</h5>
                      <button className='w-100 btn btn-outline-success mt-3'>Approve</button>
                    </div>
                  </div>
                  <div class="card shadow border-0 " style={{ width: "16rem" }}>
                    <img src="https://c8.alamy.com/comp/2RMCBCA/mockingjay-novel-by-suzanne-collins-2010-the-hunger-games-trilogy-3-2RMCBCA.jpg" style={{ height: "200px" }} class="card-img-top" alt="..." />
                    <div class="card-body text-center">
                      <h5 class="card-title" style={{ color: "#023dff" }}>Card title</h5>
                      <p class="card-text">Some quick example...</p>
                      <h5 class="card-price">$19</h5>
                      <button className='w-100 btn btn-outline-success mt-3'>Approve</button>
                    </div>
                  </div>
                  <div class="card shadow border-0 " style={{ width: "16rem" }}>
                    <img src="https://cdn.kobo.com/book-images/d7b259d7-270f-40f4-9fa4-4cf24f912687/1200/1200/False/the-hunger-games-trilogy.jpg" style={{ height: "200px" }} class="card-img-top" alt="..." />
                    <div class="card-body text-center">
                      <h5 class="card-title" style={{ color: "#023dff" }}>Card title</h5>
                      <p class="card-text">Some quick example...</p>
                      <h5 class="card-price">$19</h5>
                      <button className='w-100 btn btn-outline-success mt-3'>Approve</button>
                    </div>
                  </div>
                  <div class="card shadow border-0 " style={{ width: "16rem" }}>
                    <img src="https://www.wavy.com/wp-content/uploads/sites/3/2019/10/AP19277543454386.jpg?w=1280" style={{ height: "200px" }} class="card-img-top" alt="..." />
                    <div class="card-body text-center">
                      <h5 class="card-title" style={{ color: "#023dff" }}>Card title</h5>
                      <p class="card-text">Some quick example...</p>
                      <h5 class="card-price">$19</h5>
                      <button className='w-100 btn btn-outline-success mt-3'>Approve</button>
                    </div>
                  </div>
                  <div class="card shadow border-0 " style={{ width: "16rem" }}>
                    <img src="https://m.media-amazon.com/images/M/MV5BMWI1OGM4YjQtNmIxNi00YmE2LWJkNTAtY2Q0YjU4NTI5NWQyXkEyXkFqcGc@._V1_.jpg" style={{ height: "200px" }} class="card-img-top" alt="..." />
                    <div class="card-body text-center">
                      <h5 class="card-title" style={{ color: "#023dff" }}>Card title</h5>
                      <p class="card-text">Some quick example...</p>
                      <h5 class="card-price">$19</h5>
                      <button className='w-100 btn btn-outline-success mt-3'>Approve</button>
                    </div>
                  </div>
                  <div class="card shadow border-0 " style={{ width: "16rem" }}>
                    <img src="https://c8.alamy.com/comp/2RMCBCA/mockingjay-novel-by-suzanne-collins-2010-the-hunger-games-trilogy-3-2RMCBCA.jpg" style={{ height: "200px" }} class="card-img-top" alt="..." />
                    <div class="card-body text-center">
                      <h5 class="card-title" style={{ color: "#023dff" }}>Card title</h5>
                      <p class="card-text">Some quick example...</p>
                      <h5 class="card-price">$19</h5>
                      <button className='w-100 btn btn-outline-success mt-3'>Approve</button>
                    </div>
                  </div>
                </div>
              </>
            }
            {/* user */}
            {
              usertatus &&
              <>
                <div className='w-100 my-3 p-4 d-flex flex-wrap justify-content-center gap-4'>
                  <div class="row g-4">

                    <div class="col-12 col-md-3 col-lg-4">
                      <div class="card custom-card border rounded-3">
                        <div class="card-body">
                          <p class="text-danger small mb-3">
                            ID: 67db016f0901e0a56c1adf62
                          </p>
                          <div class="d-flex align-items-center gap-3">
                            <img src="https://png.pngtree.com/png-vector/20231019/ourmid/pngtree-user-profile-avatar-png-image_10211469.png" width="90" alt="" />
                            <div>
                              <h5 class="text-primary mb-1">Jennifer Steve</h5>
                              <p class="mb-0 text-dark">jennifer@gmail.com</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                     <div class="col-12 col-md-3 col-lg-4">
                      <div class="card custom-card border rounded-3">
                        <div class="card-body">
                          <p class="text-danger small mb-3">
                            ID: 67db016f0901e0a56c1adf62
                          </p>
                          <div class="d-flex align-items-center gap-3">
                            <img src="https://png.pngtree.com/png-vector/20231019/ourmid/pngtree-user-profile-avatar-png-image_10211469.png" width="90" alt="" />
                            <div>
                              <h5 class="text-primary mb-1">Jennifer Steve</h5>
                              <p class="mb-0 text-dark">jennifer@gmail.com</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                     <div class="col-12 col-md-3 col-lg-4">
                      <div class="card custom-card border rounded-3">
                        <div class="card-body">
                          <p class="text-danger small mb-3">
                            ID: 67db016f0901e0a56c1adf62
                          </p>
                          <div class="d-flex align-items-center gap-3">
                            <img src="https://png.pngtree.com/png-vector/20231019/ourmid/pngtree-user-profile-avatar-png-image_10211469.png" width="90" alt="" />
                            <div>
                              <h5 class="text-primary mb-1">Jennifer Steve</h5>
                              <p class="mb-0 text-dark">jennifer@gmail.com</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                     <div class="col-12 col-md-3 col-lg-4">
                      <div class="card custom-card border rounded-3">
                        <div class="card-body">
                          <p class="text-danger small mb-3">
                            ID: 67db016f0901e0a56c1adf62
                          </p>
                          <div class="d-flex align-items-center gap-3">
                            <img src="https://png.pngtree.com/png-vector/20231019/ourmid/pngtree-user-profile-avatar-png-image_10211469.png" width="90" alt="" />
                            <div>
                              <h5 class="text-primary mb-1">Jennifer Steve</h5>
                              <p class="mb-0 text-dark">jennifer@gmail.com</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="col-12 col-md-3 col-lg-4">
                      <div class="card custom-card border rounded-3">
                        <div class="card-body">
                          <p class="text-danger small mb-3">
                            ID: 67db016f0901e0a56c1adf62
                          </p>
                          <div class="d-flex align-items-center gap-3">
                            <img src="https://png.pngtree.com/png-vector/20231019/ourmid/pngtree-user-profile-avatar-png-image_10211469.png" width="90" alt="" />
                            <div>
                              <h5 class="text-primary mb-1">Jennifer Steve</h5>
                              <p class="mb-0 text-dark">jennifer@gmail.com</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div class="col-12 col-md-3 col-lg-4">
                      <div class="card custom-card border rounded-3">
                        <div class="card-body">
                          <p class="text-danger small mb-3">
                            ID: 67db016f0901e0a56c1adf62
                          </p>
                          <div class="d-flex align-items-center gap-3">
                            <img src="https://png.pngtree.com/png-vector/20231019/ourmid/pngtree-user-profile-avatar-png-image_10211469.png" width="90" alt="" />
                            <div>
                              <h5 class="text-primary mb-1">Jennifer Steve</h5>
                              <p class="mb-0 text-dark">jennifer@gmail.com</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>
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