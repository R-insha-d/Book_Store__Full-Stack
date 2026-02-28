import React from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSidebar from "../components/AdminSidebar";
import Footer from "../../components/Footer";
import { MdEdit } from "react-icons/md";


function Settings() {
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
                      Lorem ipsum dolor sit amet consectetur adipisicing elit.
                      Perspiciatis id maxime quia asperiores in cupiditate
                      voluptatum quisquam nemo vitae odio, facilis aperiam.
                      Ipsum incidunt labore asperiores! Blanditiis soluta fuga
                      aut?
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
                        style={{ width: "250px"}}
                      >
                        <img
                          src="https://png.pngtree.com/png-vector/20231019/ourmid/pngtree-user-profile-avatar-png-image_10211467.png"
                          width="120"
                          alt="Profile"
                          className="rounded-circle"
                        />

                        <MdEdit
                          className="p-1 position-absolute"
                          style={{
                            top: "80px",
                            right: "80px",
                            width: "30px",
                            height: "30px",
                            background: "yellow",
                            borderRadius: "8px",
                            cursor: "pointer",
                          }}
                          color="black"
                        />
                      </div>
                    </div>

                    <div className="mx-auto" style={{ maxWidth: "400px" }}>
                      <input
                        type="text"
                        className="form-control rounded mb-3"
                        placeholder="Username"
                      />

                      <input
                        type="password"
                        className="form-control rounded mb-3"
                        placeholder="Enter Password"
                      />

                      <input
                        type="password"
                        className="form-control rounded mb-3"
                        placeholder="Confirm Password"
                      />

                      <div className="w-100 d-flex gap-2">
                        <button className="w-100 btn bg-warning text-white">Reset</button>
                        <button className="w-100 btn bg-success text-white">Update</button>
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