// import React from 'react'
import { useDispatch } from 'react-redux'
import { action } from './store'

export default function Buttons() {
    let dispatch = useDispatch();
  return (
    <div>
      <button onClick={()=>dispatch(action(1000))}>Add Money</button>
      <button onClick={()=>dispatch(action(-1000))}>Withdraw Money</button>
     <button onClick={()=>dispatch({ type: "Reset" })}>Reset Money</button>
    </div>
  )
}
