import Header from '../components/Header'
import Footer from '../../components/Footer'
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { allBooksApi } from '../../services/allApi';
import { HiMenu } from "react-icons/hi";
import { useContext } from 'react';
import { searchContext } from '../../contextApi/ContextApi';


function AllBooks() {

  const [token, setToken] = useState("")
  const [bookList, setBookList] = useState([])
  const [allCategory, setAllCategory] = useState([])
  const [collapse, setCollapse] = useState(false)
  const [tempBookList, setTempBookList] = useState([])
  const [searchkey, setSearchKey] = useState("")
  // consuming searchContext
  const {globalSearchKey,setGlobalSearchKey}=useContext(searchContext)

  useEffect(() => {
    if (sessionStorage.getItem('token')) {
      getAllBooks()
      setToken(sessionStorage.getItem('token'))
    }
    else {
      setToken("")
    }
  }, [globalSearchKey])

  const getAllBooks = async () => {
    const response = await allBooksApi(globalSearchKey)

    if (response.status === 200) {
      const allbooks = response?.data
      setBookList(allbooks)
      setTempBookList(allbooks)

      const categories = []
      allbooks.forEach((item) => {
        if (!categories.includes(item?.category)) {
          categories.push(item?.category)
        }
      })
      setAllCategory(categories)
    }
  }

  const filterBooks = (category) => {
    if (category === 'no-filter') {
      getAllBooks()
    }
    else {
      const filter = tempBookList.filter(item =>
        item?.category?.toLowerCase().includes(category.toLowerCase())
      )
      setBookList(filter)
    }
  }

  return (
    <>
      <Header />

      {
        token ?

          <div className='w-100 py-4' style={{ minHeight: "70vh" }}>
            <h1 className="text-center fs-2">Collections</h1>

            {/* Search */}
            <div className='w-100 py-4 d-flex justify-content-center my-5'>
              <div className='w-100 d-flex justify-content-center text-center my-3'>
                <input 
                  type="search" 
                  placeholder='Search by Title' 
                  className='form-control w-50' 
                  style={{borderRadius:"8px",boxShadow:"0px 0px 1px 0px black"}}
                  value={globalSearchKey}
                  onChange={(e) => setGlobalSearchKey(e.target.value)}
                />
                {/* <button className='btn text-white' style={{ background: "#3d4df8" }}>Search</button> */}
              </div>
            </div>

            {/* Layout */}
            <div className="container-fluid">
              <div className="d-flex">

                {/* 🔹 Sidebar */}
                <div
                  className="p-3 "
                  style={{
                    width: collapse ? "70px" : "260px",
                    transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
                    overflow: "hidden",
                    flexShrink: 0
                  }}
                >

                  {/* Menu */}
                  <div className="mb-3 fs-3">
                    <HiMenu
                      style={{ cursor: "pointer" }}
                      onClick={() => setCollapse(!collapse)}
                    />
                  </div>

                  {/* Title */}
                  <h4
                    className="mb-3"
                    style={{
                      opacity: collapse ? 0 : 1,
                      transition: "opacity 0.3s ease"
                    }}
                  >
                    Filters
                  </h4>

                  {/* Filters */}
                  <div
                    style={{
                      opacity: collapse ? 0 : 1,
                      transform: collapse ? "translateX(-10px)" : "translateX(0)",
                      transition: "all 0.4s ease"
                    }}
                  >
                    {
                      allCategory?.map((item) => (
                        <div className="form-check mb-2" key={item}>
                          <input
                            onClick={() => { filterBooks(item) }}
                            className="form-check-input"
                            type="radio"
                            name="category"
                            id={item}
                          />
                          <label className="form-check-label" htmlFor={item}>
                            {item}
                          </label>
                        </div>
                      ))
                    }

                    <div className="form-check mb-2">
                      <input
                        className="form-check-input"
                        onClick={() => { filterBooks('no-filter') }}
                        type="radio"
                        name="category"
                        id="no-filter"
                      />
                      <label className="form-check-label" htmlFor="no-filter">
                        No Filter
                      </label>
                    </div>
                  </div>
                </div>

                {/* 🔹 Books Section */}
                <div
                  style={{
                    flex: 1,
                    transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)"
                  }}
                  className="d-flex justify-content-center align-items-center"
                >

                  <div className="row g-4 p-3 justify-content-center">

                    {
                      bookList.filter(item=>item.status==="approved").length > 0 ? (
                        bookList.filter(item=>item.status==="approved").map((item) => (
                          <div
                            key={item._id}
                            className="col-12 col-sm-6 col-md-4 col-lg-3 d-flex justify-content-center align-items-center"
                            style={{ width: "320px" }}
                          >
                            <div className="card shadow border-0 w-100" style={{ maxWidth: "16rem" }}>
                              <Link to={`/books/${item?._id}/view`}>
                                <img
                                  src={item?.image}
                                  style={{ height: "200px", objectFit: "cover" }}
                                  className="card-img-top"
                                  alt="book"
                                />
                              </Link>

                              <div className="card-body text-center">
                                <h5 className="card-title" style={{ color: "#023dff" }}>
                                  {item?.title.slice(0, 20)}...
                                </h5>
                                <p className="card-text">
                                  {item?.abstract?.slice(0, 80)}...
                                </p>
                                <h5 className="card-price">
                                  {item?.price}&#8377;
                                </h5>
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="col-12 text-center">
                          <div
                            className="d-flex justify-content-center align-items-center"
                            style={{ height: "50vh" }}
                          >
                            <img src="" alt="" />
                          </div>
                          <h4 className="text-danger">
                            No Books Available!!
                          </h4>
                        </div>
                      )
                    }

                  </div>
                </div>

              </div>
            </div>

          </div>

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

      <Footer />
    </>
  )
}

export default AllBooks