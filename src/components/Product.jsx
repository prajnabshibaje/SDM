import React from 'react'
import Card from './Card'
import ScreenImg from '../assets/image.png'
import {useNavigate} from "react-router-dom"

    
export default function Product() {
    const nav = useNavigate();
    return (
        <>                          
            <div style={{display:"flex",gap:"10px"}}>Product
            <Card image={ScreenImg} name={"Mobile"} />
            <Card image={ScreenImg} name={"TV"} />
                <Card image={ScreenImg} name={"Watch"} />
                <button onClick={()=>nav("/")}>Home</button>
                <button onClick={()=>nav("/about")}>About</button>
           </div>

          </> 
  )
}
