// import axios from 'axios'
import React from 'react'
import Product from '../Component/Product'
import { useState } from 'react'

const AddProducts = () => {

  let [formData, setFormData] = useState({
    name:"",
    desc:"",
    quantity:0,
    price:"",
    category:"",
    image:""
  })


  let handleChange = (e) =>{
    let {name,value} = e.target;
    // let key = e.target.name
    // let value = e.target.value
    setFormData({
      ...formData,
    [name]: value,
    })
  }

  let handleAdd = (e)=>{
    e.preventDefault();
    // axios.post(`http://localhost:5000/ekartApi/ekart`, formData)
    // alert.success(`product is added`)
    console.log(formData)
  }




  return (
    <div>
      <h1>Add products</h1>
      <div className="formbox">
        <input
         type="text"
          placeholder='add product name'
           name='name' 
           onChange={handleChange}
           value={formData.name}/>

        <input 
        type="text"
         placeholder='add description' 
         name='desc'
         onChange={handleChange}
         value={formData.desc} />

        <input
         type="text" 
         placeholder='add quantity'
          name='quantity'
          onChange={handleChange} 
          value={formData.quantity}/>

        <input
         type="number"
          placeholder='add price' 
          name='price'
          onChange={handleChange}
          value={formData.price} />

        <input 
        type="text" 
        placeholder='add category' 
        name='category' 
        onChange={handleChange}
        value={formData.category}/>

        <input
         type="text"
          placeholder='add image'
           name='image'
           onChange={handleChange} 
           value={formData.image}/>

        <button>Add product</button>
      </div>
    </div>
  )
}

export default AddProducts
