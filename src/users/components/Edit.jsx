import React, { useEffect, useState } from 'react'
import { useContext } from 'react';
import { profileContext } from '../../contextApi/ContextApi';

import { FiEdit } from "react-icons/fi";
import { RiImageEditLine } from "react-icons/ri";
import { getProfileApi ,updateProfileApi} from '../../services/allApi';
import base_Url from '../../services/baseUrl';
import { toast } from 'react-toastify';



function Edit() {
    const [editmodal, setEditModal] = useState(false)
    const [profileData, setProfileData] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
        role: "",
        profileLogo: "",
        bio: "",
    })
    const [preview, setPreview] = useState("")
    const {profileStatus,setProfileStatus}=useContext(profileContext)

    useEffect(() => {
        if (sessionStorage.getItem('token') && editmodal) {
            getProfileData()
        }
    }, [editmodal])

    const getProfileData = async () => {
        const response = await getProfileApi()
        if (response.status === 200) {
            console.log(response?.data)
            const user = response?.data
            setProfileData({
                username: user?.username,
                email: user?.email,
                password: user?.password,
                confirmPassword: user?.password,
                role: user?.role,
                profileLogo: user?.profile,
                bio: user?.bio,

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
        else{
            if (password !== confirmPassword) {
                toast.error("Password and Confirm Password should be same")
                console.log(password, confirmPassword)
            }
            else{
                const formData = new FormData()
                if(preview){
                    for(let key in profileData){
                        formData.append(key, profileData[key])
                    }
                    const response = await updateProfileApi(formData)
                    console.log(response)
                    if(response.status === 200){
                        toast.success("Profile Updated Successfully")
                        getProfileData()
                        const profileData = response?.data
                        sessionStorage.setItem("dp", profileData?.profile)
                        sessionStorage.setItem("uname", profileData?.username)
                        sessionStorage.setItem("bio", profileData?.bio)
                        setProfileStatus(profileData)
                        setEditModal(false)
                    }
                    else{
                        toast.error("Error Updating Profile")
                    }
                }
                else{
                    const response = await updateProfileApi(profileData)
                    console.log(response)
                    if(response.status === 200){
                        toast.success("Profile Updated Successfully")
                        getProfileData()
                        const profileData = response?.data
                        sessionStorage.setItem("dp", profileData?.profile)
                        sessionStorage.setItem("uname", profileData?.username)
                        sessionStorage.setItem("bio", profileData?.bio)
                        setProfileStatus(profileData)
                        setEditModal(false)
                    }
                    else{
                        toast.error("Something went wrong! Try Again")
                    }

                }
            }
        }
    }


    const openModal = () => {
        setEditModal(true)
    }

    const closeModal = () => {
        setEditModal(false)
    }

    return (
        <>
            {/* Edit Modal */}

            <button onClick={openModal} className='btn btn-outline-primary d-flex justify-content-center align-items-center gap-2'>Edit <FiEdit /></button>


            {
                editmodal &&
                <div className="modal fade show" style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content rounded-4">

                            {/* Header */}
                            <div className="modal-header border-0">
                                <h5 className="modal-title fw-semibold">Edit Profile</h5>
                                <button onClick={closeModal} type="button" className="btn-close"></button>
                            </div>

                            {/* Body */}
                            <div className="modal-body">

                                {/* Profile Icon */}
                                <div className="text-center mb-4">
                                    <label htmlFor="profile_pic">
                                        <input type="file" name="" className='d-none' id="profile_pic" onChange={(e) => { handleImageUpload(e) }} />
                                        <div className="rounded-circle border border-2 border-secondary d-inline-flex align-items-center justify-content-center position-relative" style={{ width: "80px", height: "80px" }}>

                                            {
                                                preview ?
                                                    <img
                                                        src={preview}
                                                        alt="Profile"
                                                        style={{
                                                            borderRadius: "50%",
                                                            width: "100%",
                                                            height: "100%",
                                                            objectFit: "cover",
                                                            backgroundPosition: "top",
                                                            backgroundRepeat: "no-repeat"
                                                        }}
                                                    />
                                                    :
                                                    <>
                                                        <img
                                                            src={profileData?.profileLogo ? profileData?.profileLogo.startsWith("https://lh3.googleusercontent.com") ? profileData?.profileLogo : `${base_Url}/uploadImg/${profileData?.profileLogo}` : "https://i.guim.co.uk/img/media/dd3acbcaaf6da1b900426ab7ca78bdab3338bf0b/333_91_2292_1376/master/2292.jpg?width=1200&height=1200&quality=85&auto=format&fit=crop&s=7c0e8d567682dde9fb072f573b8f3b85"}
                                                            alt="Profile"
                                                            style={{
                                                                borderRadius: "50%",
                                                                width: "100%",
                                                                height: "100%",
                                                                objectFit: "cover",
                                                                backgroundPosition: "top",
                                                                backgroundRepeat: "no-repeat"
                                                            }}
                                                        />
                                                        <RiImageEditLine size={27} style={{
                                                            top: "50",
                                                            left: "50",
                                                            cursor: "pointer",
                                                            boxShadow: "1px 1px 5px rgba(0, 0, 0, 0.89)",
                                                            borderRadius: "50%",
                                                            padding: "5px",
                                                            backgroundColor: "white"
                                                        }} color='black' className='position-absolute' />
                                                    </>

                                            }
                                        </div>


                                    </label>

                                </div>

                                {/* Form */}
                                <form>
                                    <div className="mb-3">
                                        <input type="text" className="form-control rounded" placeholder="Full Name" defaultValue={profileData.username} onChange={(e) => { setProfileData({ ...profileData, username: e.target.value }) }} />
                                    </div>

                                    <div className="mb-3">
                                        <input type="text" className="form-control rounded" placeholder="Password" defaultValue={profileData.password} onChange={(e) => { setProfileData({ ...profileData, password: e.target.value }) }} />
                                    </div>

                                    <div className="mb-3">
                                        <input type="text" className="form-control rounded " placeholder="Confirm Password" defaultValue={profileData.confirmPassword} onChange={(e) => { setProfileData({ ...profileData, confirmPassword: e.target.value }) }} />
                                    </div>

                                    <div className="mb-3">
                                        <textarea className="form-control rounded" rows="3" placeholder="Bio" defaultValue={profileData.bio} onChange={(e) => { setProfileData({ ...profileData, bio: e.target.value }) }}></textarea>
                                    </div>
                                </form>
                            </div>

                            {/* Footer */}
                            <div className="modal-footer border-0">
                                <button className="btn btn-outline-secondary">Reset</button>
                                <button className="btn btn-success" onClick={handleProfileEdit}>Update</button>
                            </div>

                        </div>
                    </div>
                </div>
            }
        </>
    )
}

export default Edit