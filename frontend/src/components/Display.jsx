import React from 'react'
import './Display.css';
import { useState } from 'react';
const Display = ({contract, account}) => {
  
  const [data, setData] = useState("");

  const getData = async() => {
    // Firstly we will check if there is any data in the input field..if not 
    // address in input, then we call for the address, which called it !
    
    let dataArray ;
    const addressInputed = document.querySelector("address").value;
    if(addressInputed) {
      dataArray = await contract.Display(addressInputed);
      console.log(dataArray);
    }
    else {
      dataArray = await contract.Display(account);
    }
    const isEmpty = Object.keys(dataArray).length === 0 ;
    if(!isEmpty){
      const str = dataArray.toString();
      const str_array = str.split(",");
    }
  }

  return (
    <>
      <div className='image-list'>Image Display</div>
      <input type="text" placeholder='Enter Address' className='address'></input>
      <button onClick={getData} className='center button'>Get Data </button>
    </>
    

  )
}

export default Display