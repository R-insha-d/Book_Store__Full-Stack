import base_Url from "./baseUrl";
import commonApi from "./commonApi";

// ** USer Based APIs **

// signup ap request
export const signupApi = async (data) => {
    return await commonApi(`${base_Url}/signup`, 'POST', data, '')
}

//signin 
export const signinApi = async (data) => {
    return await commonApi(`${base_Url}/signin`, 'POST', data, '')
}


//Google Signin Api
export const googleSigninApi = async (data) => {
    return await commonApi(`${base_Url}/google-login`, `POST`, data, "")
}

// add book api
export const addBookApi = async (data) => {
    const header = {
        "Authorization": `Token ${sessionStorage.getItem('token')}`,
        "Content-Type": "multipart/form-data"
    }
    return await commonApi(`${base_Url}/add-book`, 'POST', data, header)

}

// all books api
export const allBooksApi = async (search) => {
    const header = {
        "Authorization": `Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_Url}/all-books?search=${search}`, 'GET', {}, header)
}


// getBookById Api
export const getBookByIdApi = async (id) => {
    const header = {
        "Authorization": `Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_Url}/getbookbyid/${id}`, 'GET', {}, header)
}

// latest books api
export const latestBooksApi = async () => {
    return await commonApi(`${base_Url}/latest-books`, 'GET', {}, '')
}

// get logged in user added books api
export const userBooksApi = async () => {
    const header = {
        "Authorization": `Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_Url}/user-books`, 'GET', {}, header)
}

// delete user added book by id api
export const deleteBookByIdApi = async (id) => {
    const header = {
        "Authorization": `Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_Url}/delete-book/${id}/delete`, 'DELETE', {}, header)
}

// get purchased books api
export const purchasedBooksApi = async () => {
    const header = {
        "Authorization": `Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_Url}/purchased-books`, 'GET', {}, header)
}

// get user profile details api
export const getProfileApi = async () => {
    const header = {
        "Authorization": `Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_Url}/get-profile`, 'GET', {}, header)
}

// update user profile api
export const updateProfileApi = async (data) => {
    const header = {
        "Authorization": `Token ${sessionStorage.getItem('token')}`,
        "Content-Type": "multipart/form-data"
    }
    return await commonApi(`${base_Url}/update-profile`, 'PUT', data, header)
}

// get all Jop Post for user CareerList
export const getAllCareerListApi = async (search) => {
    const header = {
        "Authorization": `Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_Url}/list/jobpost?search=${search}`, 'GET', {}, header)
}

// apply for job
export const applyJobPostApi = async (data) => {
    const header = {
        "Authorization": `Token ${sessionStorage.getItem('token')}`,
        "Content-Type": "multipart/form-data"
    }
    return await commonApi(`${base_Url}/apply-jopbpost`,"POST",data,header)
}

// Purchase Book 

export const purchaseBoookApi = async (data) => {
    const header = {
        "Authorization": `Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_Url}/purchase-book`,"POST",data,header)
}







// ** Admin Based APIs **

// get all books for admin api
export const getAllAdminBooksApi = async () => {
    const header = {
        "Authorization": `Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_Url}/admin/get-books`, 'GET', {}, header)
}

// get all users for admin api
export const getAdminAllUsersApi = async () => {
    const header = {
        "Authorization": `Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_Url}/admin/get-users`, 'GET', {}, header)
}

// approve book by id api
export const getAdminApprovedBooksApi = async (id) => {
    const header = {
        "Authorization": `Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_Url}/admin/approve-book/${id}`, 'PATCH', {}, header)
}

// add jop post
export const addJobPostApi = async (data) => {
    const header = {
        "Authorization": `Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_Url}/admin/add-job`, 'POST', data, header)
}

// get all Jop Post
export const getAllJopPostApi = async (search) => {
    const header = {
        "Authorization": `Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_Url}/admin/get-post?search=${search}`, 'GET', {}, header)
}

// delete Jop post by id

export const deleteJobPostApi = async (id) => {
    const header = {
        "Authorization": `Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_Url}/admin/delete-jobpost/${id}`,'DELETE',{},header)
}

// get application Data
export const getApplicationListApi = async () => {
     const header = {
        "Authorization": `Token ${sessionStorage.getItem('token')}`
    }
    return await commonApi(`${base_Url}/admin/get-application`,'GET',{},header)
}