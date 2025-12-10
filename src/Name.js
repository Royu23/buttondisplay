import React, { useState } from 'react';

const Name = () => {
    const[name,setname]=useState("Royu");
    const roshan=()=>{
        setname("Roshan");
    }
    const hari=()=>{
        setname("Hari");
    }
    const royal=()=>{
        setname("Royal");
    }
  return (
    <>
    <div>
        <h1>{name} </h1>
    </div>
    <div>
    <button onClick={roshan}>Roshan</button>
 
    <button onClick={hari}>Hari</button>
    <button onClick={royal}>Royu</button>
    </div>
    </>
  )
}

export default Name