import React from 'react'
import {useNavigate} from "react-router-dom"

export default function Home() {
  const nav=useNavigate();
  return (
    <div>Home
      <button onClick={()=>nav("/about")}>About</button>
      <button onClick={()=>nav("/product")}>Product</button>
      <button onClick={() => nav("/state")}>State</button>
      <button onClick={() => nav("/form")}>Form</button>
    </div>

  )
}
