import React,{useState} from 'react'
import { createContext } from 'react'

export const searchContext=createContext()
export const profileContext=createContext()
export const adminContext=createContext()
export const addCareerContext=createContext()

function ContextApi({children}) {

    const [globalSearchKey,setGlobalSearchKey]=useState("")
    const [profileStatus,setProfileStatus]=useState({})
    const [adminProfileStatus,setAdminProfileStatus]=useState({})
    const [addCareerStatus,setAddCareerStatus]=useState("")


  return (
   <>
   <searchContext.Provider value={{globalSearchKey,setGlobalSearchKey}}>
    <profileContext.Provider value={{profileStatus,setProfileStatus}}>
    <adminContext.Provider value={{adminProfileStatus,setAdminProfileStatus}}>
    <addCareerContext.Provider value={{addCareerStatus,setAddCareerStatus}}>
    {children}
    </addCareerContext.Provider>
    </adminContext.Provider>
    </profileContext.Provider>
   </searchContext.Provider>
   </>
  )
}

export default ContextApi

