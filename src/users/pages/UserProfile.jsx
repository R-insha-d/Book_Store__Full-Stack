import Header from '../components/Header'
import Footer from '../../components/Footer'
import { useState, useEffect } from 'react'
import { addBookApi, userBooksApi, deleteBookByIdApi, purchasedBooksApi } from '../../services/allApi'
import { useContext } from 'react';
import { profileContext } from '../../contextApi/ContextApi';


import { toast } from 'react-toastify'

import base_Url from '../../services/baseUrl'

import { MdVerified } from "react-icons/md";
import { RiImageAddFill } from "react-icons/ri";
import Edit from '../components/Edit'





function UserProfile() {

  const [sellStatus, setSellStatus] = useState(true)
  const [bookStatus, setBookStatus] = useState(false)
  const [historyStatus, setHistoryStatus] = useState(false)
  const [username, setUsername] = useState("")
  const [profilelogo, setProfileLogo] = useState("")
  const [bio, setBio] = useState("")
  const [bookdetails, setBookDetails] = useState({
    title: "",
    author: "",
    noOfPages: "",
    image: "",
    price: "",
    discountPrice: "",
    abstract: "",
    publisher: "",
    language: "",
    isbn: "",
    category: "",
    uploadImg: []
  })
  const [previewImg, setPreviewImg] = useState("")
  const [previewList, setPreviewList] = useState([])
  const [bookStatusList, setBookStatusList] = useState([])
  const [boughtBooks, setBoughtBooks] = useState([])
  const {profileStatus,setProfileStatus}=useContext(profileContext)

  useEffect(() => {
    if (sessionStorage.getItem('uname')) {
      setUsername(sessionStorage.getItem('uname'))
      setProfileLogo(sessionStorage.getItem('dp'))
      setBio(sessionStorage.getItem('bio'))
    }
    else {
      setUsername("")
    }
  }, [profileStatus])

  // console.log(profilelogo)

  useEffect(() => {
    if (bookStatus) {
      fetchUserAddedBooks()
    }
    if (historyStatus) {
      getPurchasedBooks()
    }
  }, [bookStatus], [historyStatus])

  const handleUploadBookImg = (e) => {
    const imgFile = e.target.files[0]
    const url = URL.createObjectURL(imgFile)
    setPreviewImg(url)
    bookdetails.uploadImg.push(imgFile)
    const BookImgList = previewList
    BookImgList.push(url)
    setPreviewList(BookImgList)
  }

// conditional image url

  const imageUrl = profilelogo
  ? profilelogo.startsWith("https://lh3.googleusercontent.com")
    ? profilelogo
    : `${base_Url}/uploadImg/${profilelogo}`
  : "https://i.guim.co.uk/img/media/dd3acbcaaf6da1b900426ab7ca78bdab3338bf0b/333_91_2292_1376/master/2292.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=7c0e8d567682dde9fb072f573b8f3b85";

  // form submit handler

  const handleSubmit = async () => {
    console.log(bookdetails)
    const { title, author, noOfPages, image, price, discountPrice, abstract, publisher, language, isbn, category, uploadImg } = bookdetails
    if (!title || !author || !noOfPages || !image || !price || !discountPrice || !abstract || !publisher || !language || !isbn || !category || uploadImg.length <= 0) {
      toast.error("Enter Valid Details")
    }
    else {
      const formData = new FormData()
      formData.append("title", title)
      formData.append("author", author)
      formData.append("noOfPages", noOfPages)
      formData.append("image", image)
      formData.append("price", price)
      formData.append("discountPrice", discountPrice)
      formData.append("abstract", abstract)
      formData.append("publisher", publisher)
      formData.append("language", language)
      formData.append("isbn", isbn)
      formData.append("category", category)
      uploadImg.forEach((file) => {
        formData.append("uploadImg", file)
      })
      const response = await addBookApi(formData)
      if (response.status === 200) {
        toast.success("Book Added Successfully")
        setBookDetails({
          title: "",
          author: "",
          noOfPages: "",
          image: "",
          price: "",
          discountPrice: "",
          abstract: "",
          publisher: "",
          language: "",
          isbn: "",
          category: "",
          uploadImg: []
        })
      }
      else {
        toast.error("Book Adding Failed")
      }
    }
  }




  // get logged in user added books api

  const fetchUserAddedBooks = async () => {
    const response = await userBooksApi()
    console.log(response)
    if (response.status === 200) {
      setBookStatusList(response.data)
    }
  }

  // delete user added book by id

  const deleteBook = async (id) => {
    const response = await deleteBookByIdApi(id)
    if (response.status === 200) {
      toast.success("Book Deleted Successfully")
      fetchUserAddedBooks()
    }
    else {
      toast.error("Book Removal Failed !!")
    }
  }

  // get purchased books

  const getPurchasedBooks = async () => {
    const response = await purchasedBooksApi()
    console.log(response)
    if (response.status === 200) {
      setBoughtBooks(response.data)
    }
    else {
      toast.error("Failed to fetch Purchased Books !!")
    }
  }

  return (
    <>
      <Header />

      <div className="container-fluid p-0">
        <div className="" style={{ minHeight: "70vh" }}>

          {/* Cover Section */}
          <div className="w-100 position-relative d-flex justify-content-center "
            style={{ height: "120px", marginBottom: "150px",backgroundColor: "rgba(30, 41, 57, 1)" }}>

            {/* Profile Circle */}
            <div
              className="position-absolute bg-secondary d-flex justify-content-center align-items-center text-white shadow"
              style={{
                width: "200px",
                height: "200px",
                borderRadius: "50%",
                position: "absolute", 
                bottom: "-100px",
                left: "70px",
                border: "7px solid white",
                backgroundImage: `url(${imageUrl})`,
                backgroundSize: "cover",
                backgroundPosition: "top",
                backgroundRepeat: "no-repeat"
              }}
            >
            </div>

          </div>

          <div className='container d-flex justify-content-between align-items-center position-relative' >
            <h1 className='d-flex justify-content-center align-items-center gap-2'>{username ? username : "Guest"} <MdVerified size={26} color="rgba(43, 85, 252, 1)" /></h1>
            <Edit />
          </div>
          <div className='container my-2'>
            <p>{bio}</p>
          </div>

          {/* Tabs */}
          <div className='w-100 my-5 d-flex justify-content-center align-items-center'>
            <button onClick={() => { setSellStatus(true); setBookStatus(false); setHistoryStatus(false) }}
              className='px-3 py-2 bg-white' style={sellStatus ? { borderTop: "2px solid black", borderLeft: "2px solid black", borderRight: "2px solid black", borderBottom: "none", color: "rgba(43, 85, 252, 1)" } : { borderTop: "none", borderLeft: "none", borderRight: "none", borderBottom: "2px solid black" }}>Sell Book</button>
            <button onClick={() => { setSellStatus(false); setBookStatus(true); setHistoryStatus(false) }}
              className='px-3 py-2 bg-white' style={bookStatus ? { borderTop: "2px solid black", borderLeft: "2px solid black", borderRight: "2px solid black", borderBottom: "none", color: "rgba(43, 85, 252, 1)" } : { borderTop: "none", borderLeft: "none", borderRight: "none", borderBottom: "2px solid black" }}>Book Status</button>
            <button onClick={() => { setSellStatus(false); setBookStatus(false); setHistoryStatus(true) }}
              className='px-3 py-2 bg-white' style={historyStatus ? { borderTop: "2px solid black", borderLeft: "2px solid black", borderRight: "2px solid black", borderBottom: "none", color: "rgba(43, 85, 252, 1)" } : { borderTop: "none", borderLeft: "none", borderRight: "none", borderBottom: "2px solid black" }}>Purchase History</button>
          </div>

          {/* sell book content */}
          {
            sellStatus &&
            <>
              <div class="container my-5">
                <div class="card shadow p-4" style={{ background: "#b4b4b4" }}>

                  <h3 class="text-center mb-4">Book Details</h3>

                  <div class="row g-4">


                    <div class="col-lg-12">
                      <div class="row g-3">

                        <div class="col-md-6">
                          <input type="text" class="form-control rounded" placeholder="Title" value={bookdetails.title} onChange={(e) => setBookDetails({ ...bookdetails, title: e.target.value })} />
                        </div>

                        <div class="col-md-6">
                          <input type="text" class="form-control rounded" placeholder="Publisher" value={bookdetails.publisher} onChange={(e) => setBookDetails({ ...bookdetails, publisher: e.target.value })} />
                        </div>

                        <div class="col-md-6">
                          <input type="text" class="form-control rounded" placeholder="Author" value={bookdetails.author} onChange={(e) => setBookDetails({ ...bookdetails, author: e.target.value })} />
                        </div>

                        <div class="col-md-6">
                          <input type="text" class="form-control rounded" placeholder="Language" value={bookdetails.language} onChange={(e) => setBookDetails({ ...bookdetails, language: e.target.value })} />
                        </div>

                        <div class="col-md-6">
                          <input type="number" class="form-control rounded" placeholder="No Of Pages" value={bookdetails.noOfPages} onChange={(e) => setBookDetails({ ...bookdetails, noOfPages: parseInt(e.target.value) })} />
                        </div>

                        <div class="col-md-6">
                          <input type="text" class="form-control rounded" placeholder="ISBN" value={bookdetails.isbn} onChange={(e) => setBookDetails({ ...bookdetails, isbn: e.target.value })} />
                        </div>

                        <div class="col-md-6">
                          <input type="text" class="form-control rounded" placeholder="Image URL" value={bookdetails.image} onChange={(e) => setBookDetails({ ...bookdetails, image: e.target.value })} />
                        </div>

                        <div class="col-md-6">
                          <input type="text" class="form-control rounded" placeholder="Category" value={bookdetails.category} onChange={(e) => setBookDetails({ ...bookdetails, category: e.target.value })} />
                        </div>



                        <div className="col-lg-12">
                          <div className="row g-3">

                            {/* Left Side */}
                            <div className="col-md-6">
                              <div className="row g-3">

                                <div className="col-md-12">
                                  <input
                                    type="number"
                                    className="form-control rounded"
                                    placeholder="Price"
                                    value={bookdetails.price}
                                    onChange={(e) => setBookDetails({ ...bookdetails, price: e.target.value })}
                                  />
                                </div>

                                <div className="col-md-12">
                                  <input
                                    type="number"
                                    className="form-control rounded"
                                    placeholder="Discount Price"
                                    value={bookdetails.discountPrice}
                                    onChange={(e) => setBookDetails({ ...bookdetails, discountPrice: e.target.value })}
                                  />
                                </div>

                                <div className="col-12">
                                  <textarea
                                    className="form-control rounded"
                                    rows="5"
                                    placeholder="Abstract"
                                    value={bookdetails.abstract}
                                    onChange={(e) => setBookDetails({ ...bookdetails, abstract: e.target.value })}
                                  ></textarea>
                                </div>

                              </div>
                            </div>

                            {/* Right Side */}
                            <div className="col-md-6 text-center d-flex flex-column justify-content-center align-items-center p-0">
                              <div className="text-primary">

                                <input type="file" id="uplImg" style={{ display: "none" }} onChange={(e) => handleUploadBookImg(e)} />

                                <label htmlFor="uplImg" style={{ cursor: "pointer" }} >
                                  {
                                    previewImg ?
                                      <img
                                        src={previewImg}
                                        width="200px"
                                        alt="Upload Icon"
                                      />
                                      :
                                      <img
                                        src="https://www.pngplay.com/wp-content/uploads/8/Upload-Icon-Image-Transparent-Free-PNG.png"
                                        width="200px"
                                        alt="Upload Icon"
                                      />

                                  }

                                </label>

                              </div>

                              <div className="mt-3 text-white fw-bold">
                                {
                                  previewImg &&
                                  <>
                                    {
                                      previewList.map((item) => (
                                        <img src={item} width="100px" className='m-1' alt={"Preview "} />
                                      ))
                                    }

                                    {
                                      previewList.length < 3 &&
                                      <label htmlFor="uplImg" style={{ cursor: "pointer" }} >
                                        <input type="file" id="uplImg" style={{ display: "none" }} onChange={(e) => handleUploadBookImg(e)} />
                                        <RiImageAddFill size={30} className='text-primary' /></label>
                                    }
                                  </>


                                }
                              </div>
                            </div>

                          </div>
                        </div>


                      </div>
                    </div>

                  </div>

                  <div className='d-flex justify-content-end gap-2 my-3 mt-5'>
                    <button className='btn btn-danger'>Reset</button>
                    <button className='btn btn-success' onClick={handleSubmit}>Submit</button>
                  </div>

                </div>
              </div>
            </>
          }
          {/* book status content */}
          {
            bookStatus &&
            <>
              {bookStatusList.length > 0 ?

                <>

                  {
                    bookStatusList.map((item) => (
                      <div class="container d-flex justify-content-center align-items-center my-4">

                        <div class="card shadow p-3" style={{ maxWidth: " 900px" }}>

                          <div class="row g-0 align-items-center">

                            {/* <!-- Image --> */}
                            <div class="col-md-5 text-center">
                              <img src={item.image} class="img-fluid" style={{ height: "350px" }} alt="added books" />
                            </div>

                            {/* <!-- Content --> */}
                            <div class="col-md-7">
                              <div class="card-body">

                                <h3 class="card-title fw-bold">{item.title}</h3>

                                <p class="card-text text-muted">
                                  {item.abstract}
                                </p>


                                <div class="d-flex justify-content-between gap-2">
                                  {
                                    item.status === "pending" ?
                                      <img src="https://static.vecteezy.com/system/resources/previews/022/411/806/non_2x/pending-rubber-stamp-red-pending-rubber-grunge-stamp-seal-illustration-vector.jpg" width={180} alt="Pending" />
                                      :
                                      <img src="https://thumbs.dreamstime.com/b/vector-approved-stamp-isolated-white-29840749.jpg" width={180} alt="Approved" />
                                  }
                                  <button class="btn btn-danger px-4 mt-2 mt-auto" onClick={(e) => { deleteBook(item?._id) }} style={{ height: "40px" }}>Remove</button>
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
                <>



                  <div className='container d-flex justify-content-center align-items-center'>
                    <img src="https://i.pinimg.com/originals/5b/f0/a3/5bf0a3e0601d35349c5451fa52138ea6.gif" width={"50%"} style={{ marginTop: "-3%" }} alt="" />

                  </div>
                  <h1 className='fs-3 text-danger text-center mb-5'>No Books Added Yet !!!</h1>
                </>
              }
            </>
          }

          {/* purchase history content */}
          {historyStatus &&
            <>
              {boughtBooks.length > 0 ?

                <>
                  {
                    boughtBooks.map((item) => (
                      <div class="container d-flex justify-content-center align-items-center my-4">
                        <div class="card shadow p-3" style={{ maxWidth: " 900px" }}>
                          <div class="row g-0 align-items-center">
                            {/* <!-- Image --> */}
                            <div class="col-md-5 text-center">
                              <img src={item.image} class="img-fluid" style={{ height: "350px" }} alt="added books" />
                            </div>
                            {/* <!-- Content --> */}
                            <div class="col-md-7">
                              <div class="card-body">
                                <h3 class="card-title
                                  fw-bold">{item.title}</h3>
                                <p class="card-text text-muted">
                                  {item.abstract}
                                </p>
                                <div>
                                  <img src="https://www.cashforcars.com/content/images/purchased.png" alt="purchased" width={50} />
                                </div>
                                <div class="d-flex justify-content-between gap-2">
                                  <h4 class="text-success">{item.price}&#8377;</h4>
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
                <>
                  <div className='container d-flex justify-content-center align-items-center'>
                    <img src="https://i.pinimg.com/originals/5b/f0/a3/5bf0a3e0601d35349c5451fa52138ea6.gif" width={"50%"} style={{ marginTop: "-3%" }} alt="" />
                  </div>
                  <h1 className='fs-3 text-danger text-center mb-5'>No Purchase History Found !!!</h1>
                </>
              }
            </>
          }


        </div>


      </div>

      <Footer />
    </>
  )
}

export default UserProfile