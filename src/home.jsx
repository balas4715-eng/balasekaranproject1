import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useEffect, useState } from "react"
import Button from 'react-bootstrap/Button';


const home = ({users}) => {

  
  
  let navigate=useNavigate();
  let [count,setcount]=useState(0)
  let [iscount,setiscount]=useState(true)
  let handlenavigate=()=>{
    navigate("/product")
  }
const handlecount=()=>{
  setiscount(iscount=false)
}
const handleback=()=>{
  setiscount(iscount=true)
}
if(iscount){
  return (
    <main>
      <div>
        <center>
        <h2>HOME</h2>
        </center>
      </div>
      <div>
        <center>
        <h3 style={{paddingTop:30,paddingBottom:30}}>welcome to home</h3>
        </center>
        <center>
        {users && (
          <div style={{marginTop:10}}>
            <h5>WELCOME {users.name}</h5>
            <p>YOUR DETAILS</p>
            <div>Age: {users.age}</div>
            <div>Email: {users.email}</div>
            <div>Phone: {users.phone}</div>
            <div>City: {users.city}</div>
          </div>
        )}
        </center>
        <center>
        <Button variant="primary"onClick={handlenavigate} style={{marginLeft:10,marginTop:10}}>click To Purchase</Button>
        </center>
      </div>
      <div>
        <center>
        <Button variant='outline-primary' onClick={handlecount} style={{marginTop:30,marginLeft:20}}>COUNTING APP</Button>
        </center>
      </div>
      </main>)

}else if(!iscount){
  return(
    <main>
      <div>
        <center>
        <h1 style={{marginTop:40}}>{count}</h1>
        <Button variant="outline-primary"  onClick={()=>setcount(count+1)} style={{marginTop:40}}>INCREASE</Button>
        <Button variant="outline-secondary" onClick={()=>setcount(count-1)} style={{marginTop:40, marginLeft:10}}>DECREASE</Button>
        <Button variant='outline-danger' onClick={()=>setcount(count-count)} style={{marginTop:40, marginLeft:10}}>RESET</Button>
        </center>
      </div>
      <div>
        <center>
          <Button variant='dark' onClick={handleback} style={{marginTop:30}}>BACK TO LOBBY</Button>
        </center>
      </div>
      
    </main>
  )
}
}



export default home