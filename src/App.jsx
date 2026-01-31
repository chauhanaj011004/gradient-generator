import React, { useEffect, useState } from 'react'
import { toast, ToastContainer } from 'react-toastify';

const App = () => {

  const [num,setNum]=useState(12);
  const [type,setType]=useState("Linear");
  const [gradient,setGradient]=useState([]);

  const onCopy=(css)=>{
    console.log(css)
    navigator.clipboard.writeText(css)
    toast.success("Hi,Ajay Chauhan Gradient code copied😊",{position:'top-center'})
  }

  const getHexCode= () =>{
    const rgb=225*225*225
    const rand=Math.random()*rgb
    const floorV=Math.floor(rand)
    const  hexV=floorV.toString(16)
    const colorHex=hexV.padStart(6,"0");
    return `#${colorHex}`

  }

  const generateGradient=()=>{
    const colors=[];
   for(let i=0;i<num;i++)
   {
    const color1=getHexCode()
    const color2=getHexCode()
    const degree=Math.floor(Math.random()*360)
    const degreeString=`${degree}deg`
    if(type === "Linear")
    {
      colors.push({
        gradient:`linear-gradient(${degreeString}, ${color1}, ${color2})`,
        css:`background:linear-gradient(${degreeString}, ${color1}, ${color2})`
      }
      )
    }
    else{
      colors.push({
        gradient:`radial-gradient(circle, ${color1}, ${color2})`,
        css:`background:radial-gradient(circle, ${color1}, ${color2})`
      }
      )
    }
   }
   setGradient(colors)
  }

  useEffect(()=>{
    generateGradient()
  },[num,type])

  return (
    <div className='min-h-screen bg-white '>
      <div className=' w-9/12 mx-auto ' >
        <div className=' flex justify-between py-2'>
          <h1 className=' text-3xl font-bold'>
          🎨 Gradient_Generator-{num} {type}
          </h1>
          <div className='flex gap-4' >
          <input value={num} className=' border border-slate-300 bg-white rounded-lg w-25 p-2' placeholder='12'
           onChange={(e)=>setNum(Number(e.target.value))} >
          </input>
       
          <select  value={type} className=' border border-slate-300 bg-white rounded-lg w-25 p-2 '
           onChange={(e)=>setType(e.target.value)} >
            <option>Linear</option>
            <option>Radial</option>
          </select>
          <button className=' px-16 py-2 text-white bg-rose-500 rounded ' onClick={ generateGradient}>Generate</button>
        </div>
        </div>
        <div className=' grid grid-cols-4 gap-4' >
        {
          gradient.map((item,index)=>(
            <div
              key={index} 
              className='h-48 rounded-xl relative'
              style={{ background:item.gradient }}
             >
             <button onClick={()=>onCopy(item.css)} className=' bg-black/50 hover:bg-black text-white rounded absolute bottom-3 right-3 py-0'>Copy</button>
            </div>
          ))
        }
         
        </div> 
      </div>
      <ToastContainer></ToastContainer>
    </div>
  
  )
}

export default App
