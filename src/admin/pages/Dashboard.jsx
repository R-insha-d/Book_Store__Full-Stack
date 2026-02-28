import React from 'react'
import AdminHeader from '../components/AdminHeader'
import Footer from '../../components/Footer' 
import AdminSidebar from '../components/AdminSidebar'

function Dashboard() {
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
              <h1 className='text-center fs-2'>Dashboard</h1>
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </>
  )
}

export default Dashboard