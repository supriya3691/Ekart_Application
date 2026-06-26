import React, { useContext, useState } from 'react'
import { EkartApi } from '../Api/ContextApi'
// import ToggleAddButton from './ToggleAddButton';

const Product = () => {
    const {ekartObj, handleViewMore } = useContext(EkartApi)||{}
    // let {payload}
    let products = ekartObj.payload || [];
    // console.log(products)

    // let location = useLocation()
    // let path = location.pathname.startsWith(`/adminportal`)


//! handle button
    let[counts, setCounts]= useState({})

    const increase = (id) =>{
      setCounts({
        ...counts,
        [id]:(counts[id] || 0) +1,
      })
    }

    const decrease = (id) =>{
      if ((counts[id]||0) >1 ){
        setCounts({
          ...counts,
          [id]:counts[id] -1,
        })
      }else{
        const updatedCounts = {...counts};
        delete updatedCounts[id];
        setCounts(updatedCounts);
      }
    }

  return (
    <>
      <div className="products">
        <div className="header">
          <h2>All products</h2>
          <button><h2>Add Product</h2></button>
        </div>
        <div className="container">
            {products.map((elem)=>{
                let {_id, name, image, price} = elem
                return(
                    <div className="card">
                        <div className="image">
                            <img src={image} alt="" onClick={()=>handleViewMore(_id)}/>
                        </div>
                        <div className="title">{name}</div>
                        <div className="price">{price}.00</div>
                        <div className="box">
                          {(counts[_id] || 0) === 0 ?(
                            <button className='add-btn' onClick={()=>increase(_id)}>ADD</button>
                          ) : (
                            <div className="counter">
                              <button onClick={()=> decrease(_id)}>-</button>
                              <span>{counts[_id]}</span>
                              <button onClick={()=> increase(_id)}>+</button>
                            </div>
                          )} 
                        </div>
                    </div>

                )
            })}
        </div>
      </div>
      {/* <h1>products page</h1> */}
    </>
  )
}

export default Product
