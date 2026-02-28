import React from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { BsArrowUpRightSquareFill } from "react-icons/bs";

function Career() {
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
        <div className='container'>
          <h1 className="text-start fs-4">Current Openings</h1>
          <div className='w-100 py-5 d-flex justify-content-center'>
            <div className='w-50 d-flex justify-content-center text-center bg-success'>
              <input type="search" placeholder='Job Title' className='form-control' /><button className='btn bg-success text-white'>Search</button>
            </div>
          </div>
        </div>
        <div className='w-100 py-4' style={{ minHeight: "70vh" }}> 
          <div className='container-fluid d-flex justify-content-center align-items-center border border-success  p-2'>
            <div className='w-75 row p-2 shadow rounded'>
              <div className="col border border-danger p-3">
                <h1 className="text-center fs-5">Job Title</h1>
                <hr />
              </div>
              <div className="col d-flex align-items-top pt-3">
                <button className='btn text-white d-flex gap-2 align-items-center' style={{ background: "#3d4df8", width: "fit-content", height: "fit-content" }}>Apply <BsArrowUpRightSquareFill /></button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}

export default Career