import React, { createContext, useEffect, useState } from 'react'
import App from '../App'
import { useNavigate } from 'react-router-dom'

export const EkartApi = createContext()
export const AdminContext = createContext()

const ContextApi = () => {

    let [ekartObj, setEkartObj] = useState({})
    let getApiData = async()=>{
        
        try{
            let response = await fetch(`http://localhost:5000/ekartApi/ekart`)
            if(!response.ok){
                throw new Error("server Error")
            }

            let respObj = await response.json()
            setEkartObj(respObj)
        }catch(error){
            console.log(`server is not started : ${error.message}`)
        }
    }
    useEffect(()=>{
        getApiData()
    },[])

    //! get particular product
    let [singleProduct, setSingleProduct] = useState({})
    let navigate = useNavigate()
    let handleViewMore = async (id)=>{
      let apiResp = await fetch(`http://localhost:5000/ekartApi/ekart/${id}`)
      let res = await apiResp.json()
      setSingleProduct(res)
      navigate('/viewmore')
    }



    //!search product by title
    let handleSearchBar = async (e) =>{
      let titlename = e.target.value;
      if(!titlename){
        getApiData()
        return;
      }
      let respApi = await fetch(`http://localhost:5000/ekartApi/ekart/name/${titlename}`)
      let res= await respApi.json()
      setEkartObj(res)
    }


    //!delete single product
    let handleDeleteOneProduct = async (id) =>{
      let bool = window.confirm(`do you want to delete this product`)
      if(bool){
        try{
          let deleteResp= await fetch(`http://localhost:5000/ekartApi/ekart/${id}`, {method:"delete"
      })
      let deleteRespObj = await deleteResp.json()
      alert(deleteRespObj.message)
        }catch(error){
          alert(error.message)
        }
      }else{
        alert('product is not deleted')
      }
      

    }



  return (
    <div>
      <EkartApi.Provider value ={{ekartObj, handleViewMore, singleProduct, handleSearchBar}}>
        <AdminContext.Provider value={{handleDeleteOneProduct}} >
          <App/>
        </AdminContext.Provider>
      </EkartApi.Provider>
    </div>
  )
}

export default ContextApi
