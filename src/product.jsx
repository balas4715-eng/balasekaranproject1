import React from 'react'
import axios from 'axios'
import filtereddata from './App'
import {useEffect, useState } from "react"
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Spinner from 'react-bootstrap/Spinner';
 

const product = ({cartData, onAddToCart}) => {
  let[filtereddata,setfiltereddata]=useState([])
  let [iscart,setiscart]=useState(false)
  const getdata=async()=>{
    await axios.get("http://localhost:8000/product").then(
      (res)=>{
        setfiltereddata(res.data)
        console.log(res.data)
      }
    ).catch((err)=>{console.log(err);
    })
  }
  useEffect(()=>{
    getdata()
  },[])
  
  const handlecart=(id)=>{
    const newitem=filtereddata.filter(item=>item.id===id)
    onAddToCart(newitem[0])
    window.alert("added into cart")
  }
  const handleis=()=>{
    setiscart(true)
    console.log(iscart);
    
  }
  const handlemeh=()=>{
    setiscart(false)
  }
if(iscart){
  return(
  <div>
    <h1 className='cv'>CART</h1>
    <Button variant='secondary' className='bv' onClick={handlemeh}>PRODUCTS</Button>
    
      {cartData.map((item,index)=>(
      
        <center key={index+1}>
          <Card style={{ width: '18rem' }}  className='nnn'>
            <center>
              <Card.Img variant="top"  src={item.image} style={{ width: '9rem',height:'12rem'}}/>
            </center>
            <Card.Body>
              <Card.Title>{item.category}</Card.Title>
              <Card.Text style={{overflow:'scroll',height:"100px"}}>{item.description}
              </Card.Text>
              <Card.Text>${item.price}</Card.Text>
            </Card.Body>
          </Card>
        </center>
      ))}
    
  </div>
  )
}

if(filtereddata.length===0){
    return( <div>
      <h1>Network Error</h1>
      <Spinner animation="border" role="status">
        <span className="visually-hidden">Loading...</span>
      </Spinner>
    </div>
    )
  }else{
  return (
    <main>
      <div><h1 className='pl'>PRODUCTS</h1>
      <Button variant='outline-primary' className='pb' onClick={handleis}>CART</Button>
    </div>
      <div className='productss'>
        {filtereddata && filtereddata.map((users,index)=>{
          return (
            <center key={index+1}>
          <Card style={{ width: '18rem' }}  className='nnn'>
            <center>
              <Card.Img variant="top"  src={users.image} style={{ width: '9rem',height:'12rem'}}/>
            </center>
            <Card.Body>
              <Card.Title>{users.category}</Card.Title>
              <Card.Text style={{overflow:'scroll',height:"100px"}}>{users.description}
              </Card.Text>
              <Card.Text>${users.price}</Card.Text>
              <Button variant="primary" onClick={()=>handlecart(users.id)}>BUY</Button>
            </Card.Body>
          </Card>
          </center>
  );
        })}
      </div>
    </main>
    
  )
}
}

export default product



