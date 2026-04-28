import React, { useContext, useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './users/pages/Home'
import Auth from './pages/Auth'
import AllBooks from './users/pages/AllBooks'
import ViewBook from './users/pages/ViewBook'
import Career from './users/pages/Career'
import Contact from './users/pages/Contact'
import UserProfile from './users/pages/UserProfile'
import Preloader from './components/Preloader'
import { ToastContainer } from 'react-toastify';


import Dashboard from './admin/pages/Dashboard'
import CareerList from './admin/pages/CareerList'
import BookList from './admin/pages/BookList'
import Settings from './admin/pages/Settings'
import Pnf from './pages/Pnf'
import PaymentSuccess from './users/pages/PaymentSuccess'
import PaymentFailed from './users/pages/PaymentFailed'
import { authRoleContext } from './contextApi/AuthContextApi'


function App() {

  const [loading, setLoading] = useState(true)
  const { role } = useContext(authRoleContext)
  console.log(role)

  useEffect(() => {
    setTimeout(() => {
      setLoading(false)
    }, 3000)
  }, [])


  return (
    <>
      <Routes>
        {/* User */}
        <Route path='/' element={loading ? <Preloader /> : <Home />} />
        <Route path='/login' element={<Auth />} />
        <Route path='/register' element={<Auth register />} />
        {
          role === "User" &&
          <>

            <Route path='/books' element={<AllBooks />} />
            <Route path='/books/:id/view' element={<ViewBook />} />
            <Route path='/career' element={<Career />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/user-profile' element={<UserProfile />} />
            <Route path='/payment-success' element={<PaymentSuccess />} />
            <Route path='/payment-failed' element={<PaymentFailed />} />

          </>
        }

        {/* Admin */}
        {
          role === "admin" &&
          <>
            <Route path='/admin-dashboard' element={loading ? <Preloader /> : <Dashboard />} />
            <Route path='/admin-career' element={<CareerList />} />
            <Route path='/admin-books' element={<BookList />} />
            <Route path='/admin-settings' element={<Settings />} />
          </>
        }

        <Route path='/*' element={<Pnf />} />
      </Routes>

      <ToastContainer />
    </>
  )
}

export default App