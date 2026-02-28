import React from 'react'
import Header from '../components/Header'
import Footer from '../../components/Footer'
import { BsArrowUpRightSquareFill } from "react-icons/bs";
import { Link } from 'react-router-dom';


function AllBooks() {
  return (
    <>
      <Header />
      <div className='w-100 py-4' style={{ minHeight: "70vh" }}>
        <h1 className="text-center fs-2">Collections</h1>
         <div className='w-100 py-4 d-flex justify-content-center'>
           <div className='w-50 d-flex justify-content-center text-center bg-success'>
            <input type="search" placeholder='Search by Title' className='form-control'/><button className='btn text-white' style={{background:"#3d4df8"}}>Search</button>
          </div>
         </div>
         {/* Cards */}
          <div className='w-100 my-3 p-4 d-flex flex-wrap justify-content-center gap-4'>
            <div class="card shadow border-0 " style={{ width: "16rem" }}>
              <Link to={'/books/1/view'}>
              <img src="https://cdn.kobo.com/book-images/d7b259d7-270f-40f4-9fa4-4cf24f912687/1200/1200/False/the-hunger-games-trilogy.jpg" style={{ height: "200px" }} class="card-img-top" alt="..." />
              </Link>
              <div class="card-body text-center">
                <h5 class="card-title" style={{ color: "#023dff" }}>Card title</h5>
                <p class="card-text">Some quick example...</p>
                <h5 class="card-price">$19</h5>
              </div>
            </div>
            <div class="card shadow border-0 " style={{ width: "16rem" }}>
              <Link to={'/books/1/view'}>
              <img src="https://www.wavy.com/wp-content/uploads/sites/3/2019/10/AP19277543454386.jpg?w=1280" style={{ height: "200px" }} class="card-img-top" alt="..." />
              </Link>
              <div class="card-body text-center">
                <h5 class="card-title" style={{ color: "#023dff" }}>Card title</h5>
                <p class="card-text">Some quick example...</p>
                <h5 class="card-price">$19</h5>
              </div>
            </div>
            <div class="card shadow border-0 " style={{ width: "16rem" }}>
              <Link to={'/books/1/view'}>
              <img src="https://m.media-amazon.com/images/M/MV5BMWI1OGM4YjQtNmIxNi00YmE2LWJkNTAtY2Q0YjU4NTI5NWQyXkEyXkFqcGc@._V1_.jpg" style={{ height: "200px" }} class="card-img-top" alt="..." />
              </Link>
              <div class="card-body text-center">
                <h5 class="card-title" style={{ color: "#023dff" }}>Card title</h5>
                <p class="card-text">Some quick example...</p>
                <h5 class="card-price">$19</h5>
              </div>
            </div>
            <div class="card shadow border-0 " style={{ width: "16rem" }}>
              <Link to={'/books/1/view'}>
              <img src="https://c8.alamy.com/comp/2RMCBCA/mockingjay-novel-by-suzanne-collins-2010-the-hunger-games-trilogy-3-2RMCBCA.jpg" style={{ height: "200px" }} class="card-img-top" alt="..." />
              </Link>
              <div class="card-body text-center">
                <h5 class="card-title" style={{ color: "#023dff" }}>Card title</h5>
                <p class="card-text">Some quick example...</p>
                <h5 class="card-price">$19</h5>
              </div>
            </div>
          </div>
      </div>
      <Footer />
    </>
  )
}

export default AllBooks