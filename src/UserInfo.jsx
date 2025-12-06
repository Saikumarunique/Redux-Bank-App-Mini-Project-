// import React from 'react'
import { useSelector } from 'react-redux'

export default function UserInfo() {
    let data = useSelector(state => state.User)
  return (
    <div>
      <h1>Username: {data.username}</h1>
         <h1>Account Balance: {data.Balance}</h1>
    </div>
  )
}
