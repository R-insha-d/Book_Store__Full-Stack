import React, { useState } from "react";
import { addJobPostApi } from "../../services/allApi";
import { toast } from "react-toastify";
import { useContext } from "react";
import { addCareerContext } from "../../contextApi/ContextApi";

function AddJobPost() {
    const [showModal, setShowModal] = useState(false);
    const [jobData, setJobData] = useState({
        title: "", location: "", jobType: "", salary: "", qualification: "", experience: "", description: ""
    })
    const handelReset = () => {
        setJobData({
            title: "", location: "", jobType: "", salary: "", qualification: "", experience: "", description: ""
        })
    }
    const {setAddCareerStatus}=useContext(addCareerContext)



    const handleSubmit = async () => {
        console.log(jobData)
        const { title, location, jobType, salary, qualification, experience, description } = jobData
        if (!title || !location || !jobType || !salary || !qualification || !experience || !description) {
            toast.warning("Enter Valid Inputs")
        }
        else {
            const response = await addJobPostApi(jobData)
            if (response.status === 200) {
                toast.success("Job Post Added !!")
                handelReset()
                setShowModal(false)
                setAddCareerStatus(response)
            }
            else {
                console.log(response)
                toast.error("Something Went Wrong !!")
                if (response?.data) {
                    toast.info(response?.data)
                }
            }
        }
    }

    return (
        <>
            {/* Button */}
            <button
                onClick={() => setShowModal(true)}
                type="button"
                className="btn btn-success text-white"
                style={{ whiteSpace: "nowrap" }}
            >
                Add Job +
            </button>

            {/* Modal */}
            {showModal && (
                <>
                    <div className="modal show fade d-block" tabIndex="-1">
                        <div className="modal-dialog modal-lg">
                            <div className="modal-content">

                                {/* Header */}
                                <div className="modal-header">
                                    <h5 className="modal-title">Add Job</h5>
                                    <button
                                        type="button"
                                        className="btn-close"
                                        onClick={() => setShowModal(false)}
                                    ></button>
                                </div>

                                {/* Body */}
                                <div className="modal-body">
                                    <form>
                                        <div className="row g-3">

                                            <div className="col-md-6">
                                                <label className="form-label">Title</label>
                                                <input
                                                    type="text"
                                                    value={jobData.title}
                                                    onChange={(e) => { setJobData({ ...jobData, title: e.target.value }) }}
                                                    className="form-control rounded"
                                                    placeholder="Enter job title"
                                                />
                                            </div>

                                            <div className="col-md-6">
                                                <label className="form-label">Location</label>
                                                <input
                                                    type="text"
                                                    value={jobData.location}
                                                    onChange={(e) => { setJobData({ ...jobData, location: e.target.value }) }}
                                                    className="form-control rounded"
                                                    placeholder="Enter location"
                                                />
                                            </div>

                                            <div className="col-md-6">
                                                <label className="form-label">Job Type</label>
                                                <input
                                                    type="text"
                                                    value={jobData.jobType}
                                                    onChange={(e) => { setJobData({ ...jobData, jobType: e.target.value }) }}
                                                    className="form-control rounded"
                                                    placeholder="JobType"
                                                />
                                            </div>

                                            <div className="col-md-6">
                                                <label className="form-label">Salary</label>
                                                <input
                                                    type="text"
                                                    value={jobData.salary}
                                                    onChange={(e) => { setJobData({ ...jobData, salary: e.target.value }) }}
                                                    className="form-control rounded"
                                                    placeholder="Enter salary"
                                                />
                                            </div>

                                            <div className="col-md-6">
                                                <label className="form-label">Qualification</label>
                                                <input
                                                    type="text"
                                                    value={jobData.qualification}
                                                    onChange={(e) => { setJobData({ ...jobData, qualification: e.target.value }) }}
                                                    className="form-control rounded"
                                                    placeholder="Enter qualification"
                                                />
                                            </div>

                                            <div className="col-md-6">
                                                <label className="form-label">Experience</label>
                                                <input
                                                    type="text"
                                                    value={jobData.experience}
                                                    onChange={(e) => { setJobData({ ...jobData, experience: e.target.value }) }}
                                                    className="form-control rounded"
                                                    placeholder="Enter experience"
                                                />
                                            </div>

                                            <div className="col-12">
                                                <label className="form-label">Description</label>
                                                <textarea
                                                    className="form-control rounded"
                                                    value={jobData.description}
                                                    onChange={(e) => { setJobData({ ...jobData, description: e.target.value }) }}
                                                    rows="3"
                                                    placeholder="Enter job description"
                                                ></textarea>
                                            </div>

                                        </div>
                                    </form>
                                </div>

                                {/* Footer */}
                                <div className="modal-footer">
                                    <button
                                        type="button"
                                        className="btn btn-danger"
                                        onClick={handelReset}
                                    >
                                        Rest
                                    </button>
                                    <button
                                        onClick={handleSubmit}
                                        type="button" className="btn btn-success">
                                        Save Job
                                    </button>
                                </div>

                            </div>
                        </div>
                    </div>

                    {/* Backdrop */}
                    <div className="modal-backdrop fade show"></div>
                </>
            )}
        </>
    );
}

export default AddJobPost;