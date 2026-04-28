import React, { useEffect, useState } from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSidebar from "../components/AdminSidebar";
import Footer from "../../components/Footer";
import { MdEdit } from "react-icons/md";
import { RiImageEditLine } from "react-icons/ri";
import base_Url from "../../services/baseUrl";
import { getProfileApi, updateProfileApi } from "../../services/allApi";
import { toast } from "react-toastify";
import { useContext } from "react";
import { adminContext } from "../../contextApi/ContextApi";


function Settings() {
  const [profileData, setProfileData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "",
    profilePic: "",
    bio: "",
  })
  const [preview, setPreview] = useState("")
  const {adminProfileStatus,setAdminProfileStatus} = useContext(adminContext)


  useEffect(() => {
    if (sessionStorage.getItem('token')) {
      getAdminProfileData()
    }
  }, [])


  const getAdminProfileData = async () => {
    const response = await getProfileApi()
    if (response.status === 200) {
      console.log(response?.data)
      const admin = response?.data
      console.log(admin)
      setProfileData({
        username: admin?.username,
        email: admin?.email,
        password: admin?.password,
        confirmPassword: admin?.password,
        role: admin?.role,
        profilePic: admin?.profile,
        bio: admin?.bio,

      })
    }
    else {
      console.log("Error fetching profile data")
    }
  }

  // profile image upload
  const handleImageUpload = (e) => {
    const imgFile = e.target.files[0]
    const previewUrl = URL.createObjectURL(imgFile)
    setPreview(previewUrl)
    setProfileData({ ...profileData, profile: imgFile })
  }


  // profile edit submit handler
  const handleProfileEdit = async (e) => {
    // console.log(profileData)
    const { username, email, password, confirmPassword, role, profileLogo, bio } = profileData
    if (!username || !email || !password || !confirmPassword || !role) {
      toast.warning("Enter Valid Details")

    }
    else {
      if (password !== confirmPassword) {
        toast.error("Password and Confirm Password should be same")
        console.log(password, confirmPassword)
      }
      else {
        const formData = new FormData()
        if (preview) {
          for (let key in profileData) {
            formData.append(key, profileData[key])
          }
          const response = await updateProfileApi(formData)
          console.log(response)
          if (response.status === 200) {
            toast.success("Profile Updated Successfully")
            getAdminProfileData()
            const profileData = response?.data
            sessionStorage.setItem("dp", profileData?.profile)
            sessionStorage.setItem("uname", profileData?.username)
            sessionStorage.setItem("bio", profileData?.bio)
            setAdminProfileStatus(profileData)
          }
          else {
            toast.error("Error Updating Profile")
          }
        }
        else {
          const response = await updateProfileApi(profileData)
          console.log(response)
          if (response.status === 200) {
            toast.success("Profile Updated Successfully")
            getAdminProfileData()
            const profileData = response?.data
            sessionStorage.setItem("dp", profileData?.profile)
            sessionStorage.setItem("uname", profileData?.username)
            sessionStorage.setItem("bio", profileData?.bio)
            setAdminProfileStatus(profileData)
          }
          else {
            toast.error("Something went wrong! Try Again")
          }

        }
      }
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
              <h1 className="text-center fs-2 mb-4">Settings</h1>

              <div className="row g-4">

                {/* Left Section */}
                <div className="col-12 col-md-6">
                  <div
                    className="h-100 p-3"
                  >
                    <p style={{ textAlign: "justify" }}>
                      {profileData.bio}
                    </p>

                    <p className="my-4" style={{ textAlign: "justify" }}>
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Perspiciatis id maxime quia asperiores in cupiditate
                      voluptatum quisquam nemo vitae odio, facilis aperiam.
                      Ipsum incidunt labore asperiores! Blanditiis soluta fuga
                      aut? Sed neque, facilis, consequatur quos eveniet inventore
                      ipsam beatae iure fugiat eligendi quae laborum incidunt eum
                      quis.
                    </p>
                  </div>
                </div>

                {/* Right Section */}
                <div className="col-12 col-md-6">
                  <div
                    className="text-black rounded p-4 p-md-5 h-100"
                    style={{ backgroundColor: "rgba(219, 234, 254, 1)" }}
                  >
                    <div className="w-100 d-flex justify-content-center">
                      <div
                        className="position-relative d-flex justify-content-center align-items-center"
                        style={{ width: "250px" }}
                      >
                        <label htmlFor="profile_pic" className="position-relative d-flex justify-content-center align-items-center">
                          <input type="file" name="" className='d-none' id="profile_pic" onChange={(e) => { handleImageUpload(e) }} />
                          {
                            preview ?
                              <>
                                <img
                                  src={preview}
                                  alt="Profile"
                                  style={{
                                    borderRadius: "50%",
                                    width: "110px",
                                    height: "110px",
                                    objectFit: "cover",
                                    backgroundPosition: "top",
                                    backgroundRepeat: "no-repeat"
                                  }}
                                />
                                <RiImageEditLine size={27} style={{
                                  top: "85",
                                  left: "65",
                                  cursor: "pointer",
                                  boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.89)",
                                  borderRadius: "50%",
                                  padding: "5px",
                                  backgroundColor: "white"
                                }} color='black' className='position-absolute' />
                              </>
                              :
                              <>
                                <img
                                  src={profileData?.profilePic ? profileData?.profilePic.startsWith("https://lh3.googleusercontent.com") ? profileData?.profilePic : `${base_Url}/uploadImg/${profileData?.profilePic}` : "https://i.guim.co.uk/img/media/dd3acbcaaf6da1b900426ab7ca78bdab3338bf0b/333_91_2292_1376/master/2292.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=7c0e8d567682dde9fb072f573b8f3b85"}
                                  alt="Profile"
                                  style={{
                                    borderRadius: "50%",
                                    width: "110px",
                                    height: "110px",
                                    objectFit: "cover",
                                    backgroundPosition: "top",
                                    backgroundRepeat: "no-repeat"
                                  }}
                                />
                                <RiImageEditLine size={27} style={{
                                  top: "85",
                                  left: "65",
                                  cursor: "pointer",
                                  boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.89)",
                                  borderRadius: "50%",
                                  padding: "5px",
                                  backgroundColor: "white"
                                }} color='black' className='position-absolute' />
                              </>

                          }
                        </label>
                      </div>
                    </div>

                    <div className="mx-auto" style={{ maxWidth: "400px", marginTop: "20px" }}>
                      <input
                        type="text"
                        onChange={(e) => { setProfileData({ ...profileData, username: e.target.value }) }}
                        className="form-control rounded mb-3"
                        placeholder="Username"
                        defaultValue={profileData.username}
                      />

                       <input
                        type="text"
                        onChange={(e) => { setProfileData({ ...profileData, bio: e.target.value }) }}
                        className="form-control rounded mb-3"
                        placeholder="Username"
                        defaultValue={profileData.bio}
                      />

                      <input
                        type="text"
                        onChange={(e) => { setProfileData({ ...profileData, password: e.target.value }) }}
                        className="form-control rounded mb-3"
                        placeholder="Enter Password"
                        defaultValue={profileData.password}
                      />

                      <input
                        type="text"
                        className="form-control rounded mb-3"
                        onChange={(e) => { setProfileData({ ...profileData, confirmPassword: e.target.value }) }}
                        placeholder="Confirm Password"
                        defaultValue={profileData.confirmPassword}
                      />

                      <div className="w-100 d-flex gap-2">
                        <button className="w-100 btn bg-warning text-white">Reset</button>
                        <button onClick={handleProfileEdit} className="w-100 btn bg-success text-white">Update</button>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>

      <Footer />
    </>
  );
}

export default Settings;