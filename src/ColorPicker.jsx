import React,{useState,useEffect} from "react"
import "./ColorPicker.css"

const ColorPicker=()=>{
  const [color,setColor]=useState("red")

  useEffect(()=>{
    console.log("Selected color:",color)
  },[color])

  return(
    <div className="color-picker">
      <div
        className="color-picker__preview"
        style={{backgroundColor:color}}
      />

      <div className="color-picker__buttons">
        <button
          className={`color-picker__button color-picker__button--red${color==="red"?" color-picker__button--active":""}`}
          onClick={()=>setColor("red")}
        >
          Red
        </button>

        <button
          className={`color-picker__button color-picker__button--green${color==="green"?" color-picker__button--active":""}`}
          onClick={()=>setColor("green")}
        >
          Green
        </button>

        <button
          className={`color-picker__button color-picker__button--blue${color==="blue"?" color-picker__button--active":""}`}
          onClick={()=>setColor("blue")}
        >
          Blue
        </button>
      </div>
    </div>
  )
}

export default ColorPicker
