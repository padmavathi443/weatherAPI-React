import axios from "axios"
import React, {useState } from 'react'
import "./App.css"



const App = () => {
  let[place,setPlace]=useState("")
  let[data,setData]=useState("")
  let[err,setErr]=useState("")

  let getdata=()=>{
    axios.get(`https://api.weatherapi.com/v1/current.json?key=c797f58fae634e26ac5123109252511&q=${place}`).
    then((res)=>{
      setData(res.data)
      setErr("")
      setPlace("")      
    }).catch(()=>{
      setErr("check place name")
      setData("")

    })
  }
  return (
    <div>
      <h1>WEATHER APP USING REACT</h1>
      <input type="text" placeholder="enter a place"  onChange={(e)=>setPlace(e.target.value)}/>
      <button onClick={getdata}>Get Temp Details</button>
      { 
      data!=""&&
      <div className="tempcard">
        <p>Name:{data.location.name}</p>
      <p>Region:{data.location.region}</p>
      <p>Condition:{data.current.condition.text}</p>
      <p>Temp:{data.current.temp_c}</p>
      <p>Feelslike:{data.current.feelslike_c}</p>
      </div>
      }
      {
        err!=""&& <div>{err}</div>
      }
      
    
      

    </div>
  )
}

export default App