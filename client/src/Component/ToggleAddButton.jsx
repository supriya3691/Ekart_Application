import React, { useState } from 'react'

const ToggleAddButton = () => {

    let[bool, setBool] = useState(true)
    let[count, setCount] = useState(0)
  let handleClick = ()=>{
    setBool(false)
    setCount(count+1)
  }
  let handleInc = ()=>{
    setCount(count+1)
  }
  let handleDec = ()=>{
    setCount(count-1)
  }

  return (
    <div>
      <button onClick={handleClick}>
        {bool ? <>ADD</>:
        <>
          <div className="counter">
            <button className="c-btn">+</button>
            <div>{count}</div>
            <button className="c-btn">-</button>
          </div>
        </>}
      </button>
    </div>
  )
}

export default ToggleAddButton
