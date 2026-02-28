import React from 'react'
import Footer from '../../components/Footer'
import Header from '../components/Header'
import BgImage from '../../assets/homebg.jpg'
import AutherFeatured from '../../assets/auther-featured.png'
import Testimonial from '../../assets/testimonial.png'
import { FaMagnifyingGlass } from "react-icons/fa6";


function Home() {
  const heroStyle = {
    backgroundImage: `url(${BgImage})`,
    minHeight: "70vh",
    backgroundSize: 'cover',
    backgroundRepeat: "no-repeat",
    backgroundAttachment: "fixed",
    backgroundPosition: "center"
  }

  return (
    <>
      <Header />
      <section className='main'>
        <div className="container-fluid p-0">
          <div className="container-fluid p-0" style={heroStyle}>
            <div className='container-fluid text-white d-flex justify-content-center align-items-center' style={{ minHeight: "70vh", backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
              <div className='container-fluid text-white text-center'>
                <h1>Wonderful Gifts</h1>
                <h6>Give your family and friends a book</h6>
                <div className='w-100 d-flex justify-content-center align-items-center'>
                  <div className='d-flex justify-content-between align-items-center bg-white p-0' style={{ width: "220px", borderRadius: "15px", position: "relative" }}>
                    <input type="text" className='form-control' style={{ borderRadius: "15px", height: "30px" }} placeholder='Search Books' />
                    <FaMagnifyingGlass color='black' style={{ position: "absolute", left: "185px" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* New Arrivals */}
      <section className='my-4'>
        <div className='w-100'>
          <h1 className="text-center fs-2">New Arrivals</h1>
          <h1 className="text-center fs-5">Explore Our Latest Collection</h1>
          {/* Cards */}
          <div className='w-100 my-3 p-4 d-flex flex-wrap justify-content-center gap-4'>
            <div class="card shadow border-0 " style={{ width: "16rem" }}>
              <img src="https://cdn.kobo.com/book-images/d7b259d7-270f-40f4-9fa4-4cf24f912687/1200/1200/False/the-hunger-games-trilogy.jpg" style={{ height: "200px" }} class="card-img-top" alt="..." />
              <div class="card-body text-center">
                <h5 class="card-title" style={{ color: "#023dff" }}>Card title</h5>
                <p class="card-text">Some quick example...</p>
                <h5 class="card-price">$19</h5>
              </div>
            </div>
            <div class="card shadow border-0 " style={{ width: "16rem" }}>
              <img src="https://www.wavy.com/wp-content/uploads/sites/3/2019/10/AP19277543454386.jpg?w=1280" style={{ height: "200px" }} class="card-img-top" alt="..." />
              <div class="card-body text-center">
                <h5 class="card-title" style={{ color: "#023dff" }}>Card title</h5>
                <p class="card-text">Some quick example...</p>
                <h5 class="card-price">$19</h5>
              </div>
            </div>
            <div class="card shadow border-0 " style={{ width: "16rem" }}>
              <img src="https://m.media-amazon.com/images/M/MV5BMWI1OGM4YjQtNmIxNi00YmE2LWJkNTAtY2Q0YjU4NTI5NWQyXkEyXkFqcGc@._V1_.jpg" style={{ height: "200px" }} class="card-img-top" alt="..." />
              <div class="card-body text-center">
                <h5 class="card-title" style={{ color: "#023dff" }}>Card title</h5>
                <p class="card-text">Some quick example...</p>
                <h5 class="card-price">$19</h5>
              </div>
            </div>
            <div class="card shadow border-0 " style={{ width: "16rem" }}>
              <img src="https://c8.alamy.com/comp/2RMCBCA/mockingjay-novel-by-suzanne-collins-2010-the-hunger-games-trilogy-3-2RMCBCA.jpg" style={{ height: "200px" }} class="card-img-top" alt="..." />
              <div class="card-body text-center">
                <h5 class="card-title" style={{ color: "#023dff" }}>Card title</h5>
                <p class="card-text">Some quick example...</p>
                <h5 class="card-price">$19</h5>
              </div>
            </div>
          </div>
        </div>
        <div className='text-center'>
          <button className='btn text-white' style={{ backgroundColor: "rgba(22, 61, 111, 1)" }}>Explore More</button>
        </div>
      </section>
      {/* Featured Authers */}
      <section className="container my-5">
        <div className="row justify-content-center align-items-center g-4">

          {/* Text Column */}
          <div className="col-12 col-md-6">
            <div className="text-center text-md-start">
              <h6 className="fw-bold">FEATURED AUTHORS</h6>
              <h5>Captivates with every word</h5>

              <p className="my-4" style={{ textAlign: "justify" }}>
                Authors in a bookstore application are the visionaries behind the books that fill the shelves,
                each contributing their own unique voice, creativity, and perspective to the world of literature.
                Whether writing fiction, non-fiction, poetry, or educational works, authors bring stories, ideas,
                and knowledge to life in ways that resonate with readers of all backgrounds.
              </p>

              <p style={{ textAlign: "justify" }}>
                Their work spans a wide array of genres, from thrilling mysteries and heartwarming romances to
                thought-provoking memoirs and insightful self-help books. Through their words, authors not only
                entertain and inform but also inspire and challenge readers to think deeply, reflect, and grow.
              </p>
            </div>
          </div>

          {/* Image Column */}
          <div className="col-12 col-md-6 text-center">
            <img
              src={AutherFeatured}
              alt="Featured Author"
              className="img-fluid rounded"
              style={{ maxHeight: "420px" }}
            />
          </div>

        </div>
      </section>
      {/* Testimonials */}
      <section className="container my-5 text-center">
        <div className="w-100 d-flex justify-content-center align-items-center mt-5">
          <div className='w-75'>
           <h6 className="fw-bold">TESTIMONIALS</h6>
          <h5 className='mt-2'>See What Others Are Saying</h5>
          <img src={Testimonial}  className='mt-3' style={{width:"200px",height:"200px",borderRadius:"50%"}} alt="" />
          <h5 className='mt-2'>Treesa Joseph</h5>  
          <p className='mt-2' style={{ textAlign: "justify" }}>
                Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                Aspernatur reiciendis voluptatum dolores. Nemo similique, 
                nobis officia illum laborum quas. Repudiandae voluptatem 
                alias quod vel saepe hic enim soluta molestias doloribus?
              </p>
        </div>
        </div>
      </section>
      <Footer />
    </>
  )
}

export default Home
