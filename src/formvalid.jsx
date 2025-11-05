import React, { useState } from 'react'
import {TextField,Button,Paper, Typography}from'@mui/material'
import { useNavigate } from 'react-router-dom'


const formvalid = ({onSubmit}) => {
  const [formdata,setformdata]=useState({
    name:"",
    age:"",
    email:"",
    phone:"",
    city:""
  })
  let navigate=useNavigate()
  const [error,seterror]=useState({})
  const [isform,setisform]=useState(true)
  let paperStyle={
    width:400,
    margin:"20px auto",
    padding:"20px"
}
const validate=()=>{
  const newerror={}
  if(!formdata.name){
    newerror.name="name is require"
  }
  if(formdata.age<18){
    newerror.age="age is require"
  }
  if(!formdata.email){
    newerror.email="email is require"
  }else if(!/\S+@\S+\.\S+/.test(formdata.email)){
    newerror.email="enter correct email"
  }
  if(!formdata.phone){
    newerror.phone="phone is require"
  }else if(!/^\d{10}$/.test(formdata.phone)){
    newerror.phone="phone must 10 character"
  }
  if(!formdata.city){
    newerror.city="city is require"
  }
  return newerror
}
const handlesubmit=(e)=>{
  e.preventDefault()
  console.log('submited');
  
  const newerror=validate()
  if(Object.keys(newerror).length>0){
    console.log(newerror);
    seterror(newerror)
  }else{
    console.log(formdata);
    if (onSubmit) {
      onSubmit(formdata)
    }
    navigate("/")
  }
}
const handlechange=(e)=>{
  setformdata({...formdata,[e.target.name]:e.target.value})
}
if(isform){
  return (
    <main>
    <center>
   <Paper style={paperStyle}   >
    <form onSubmit={handlesubmit}>
    <Typography>Create Account</Typography>
    <TextField name='name' error={!!error.name} helperText={error.name} label='NAME' value={formdata.name} fullWidth margin='normal' onChange={handlechange}/>
    <TextField name='age'error={!!error.age} helperText={error.age} label='AGE' value={formdata.age} fullWidth margin='normal'onChange={handlechange}/>
    <TextField name='email'error={!!error.email} helperText={error.email} label='G-MAIL' value={formdata.email} fullWidth margin='normal'onChange={handlechange}/>
    <TextField name='phone'error={!!error.phone} helperText={error.phone} label='PHONE' value={formdata.phone} fullWidth margin='normal'onChange={handlechange}/>
    <TextField name='city'error={!!error.city} helperText={error.city} label='CITY' value={formdata.city} fullWidth margin='normal'onChange={handlechange}/>
    <Button type='submit'  fullWidth>SUBMIT</Button>
    </form>
   </Paper>
   </center>
   </main>
  )}else{
    return null
  }
}


export default formvalid








