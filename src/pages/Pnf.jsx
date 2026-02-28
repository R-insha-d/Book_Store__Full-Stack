import React from 'react'
import { Link } from 'react-router-dom'

function Pnf() {
  return (
    <>
      <div className='w-100 d-flex justify-content-center align-items-center py-4 gap-2' style={{ minHeight: "90vh",flexDirection:"column" }}>
        <img src="https://assets-v2.lottiefiles.com/a/6915cc2c-1178-11ee-a783-6b784bd85af7/vUmMyG7Nho.gif" style={{width:"30%"}} alt="" />
        <h1 className='fs-6'>Oh No !</h1> 
        <h1 className='fw-bold fs-3'>Look Like You're Lost</h1>
         <h1 className='fs-6'>The page you are looking for is not available</h1>
         <Link to={"/"} className='btn text-white shadow' style={{backgroundColor:"rgba(23, 132, 200, 1)"}}>BACK TO HOME</Link>
      </div>
    </>
  )
}

export default Pnf