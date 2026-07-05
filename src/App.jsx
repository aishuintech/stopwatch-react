import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { IoIosMoon } from "react-icons/io";

import { FaMoon } from "react-icons/fa";
import { FaRegClock } from "react-icons/fa";
import { MdOutlineEventNote } from "react-icons/md";
import { IoIosSunny } from "react-icons/io";
import { IoMdSchool } from "react-icons/io";
import { LuNotebookText } from "react-icons/lu";
import { FaSquare } from "react-icons/fa6";
import { IoMdPlay } from "react-icons/io";
import { RiResetRightLine } from "react-icons/ri";
function App() {
  const [time, setTime] = useState(0);
  const [isRunning,setIsRunning]=useState(false);
  const [arr,setArr]=useState([]);
  const [toggle,setToggle]=useState(false);
  useEffect(()=>{
    let interval;
    if(isRunning){
     interval=setInterval(()=>{
        setTime((elem)=>elem+10)
      },10)
    }
    return()=>{
      clearInterval(interval)
    }
  },[isRunning])

  const formatTime=(t)=>{
    const hour=Math.floor(t/3600000);
    const min=Math.floor((t%3600000)/60000);
    const second=Math.floor((t%60000)/1000);
    const milliseconds = Math.floor((t % 1000) / 10);

    const pad=(num)=>String(num).padStart(2,'0');
    return`${pad(hour)}:${pad(min)}:${pad(second)}:${pad(milliseconds)}`;
  }
  
   const handleStart=()=>{
     setIsRunning(true);
   }
   const handleStop=()=>{
       if(isRunning&&time>0){
        setArr((elem)=>[...elem,formatTime(time)])
      }
      setIsRunning(false);
   }
   const handleReset=()=>{
      setIsRunning(false);
      setTime(0);
   }
  return (
    <div className={`app-container ${toggle ? "dark-theme" : "light-theme"}`}>
      <div className='nav'>
        <div className='navone'>
          <div><IoMdSchool  className='navicon'/></div>
          <div>
          <h2>Tann Mann Foundation</h2>
          <p>Learning School</p>
          </div>
        </div>
        <div className='toggle'>
          <div onClick={()=>setToggle(false) }className='light'><IoIosSunny /> Light</div>
          <div onClick={()=>setToggle(true)} className='dark'><IoIosMoon /> Dark</div>
        </div>
      </div>
      <div className='content'>
        <h1>Stop Watch</h1>
        <div>
          <div>Build</div>
          <div className='box'></div>
          <div>Think</div>
          <div className='box'></div>
          <div>Improve</div>
        </div>
      </div>
      <div className='parentContent'>
      <div className='content2'>
          <FaRegClock className='clock' />
          <h1>{formatTime(time)}</h1>
          <p>HH  :  MM  :  SS  :  MS</p>
          <div>
            <div className='firstbutton' onClick={handleStart}> <IoMdPlay /> Start</div>
            <div className='secondbutton' onClick={handleStop}><FaSquare  /> Stop</div>
            <div className='thirdbutton' onClick={handleReset}> <RiResetRightLine />Reset</div>
          </div>
      </div>
      </div>
      <div className='content3'>
       
        {arr.length===0 ? (<h1></h1>):(<>
              <div className='session'><LuNotebookText /> Session History</div>
              <div className='p'>
                <table style={{width:"100%" , textAlign:"center"}}>
                  <thead>
                    <tr>
                      <th>Sr. No.</th>
                      <th>Duration</th>
                      
                    </tr>
                  </thead>
                  <tbody>
                   {arr.map((elem, idx) => {
              return (
                <tr  key={idx} className='table'>
                  <td>{idx + 1}</td> {/* 1 se serial number shuru hoga */}
                  <td className='t'><MdOutlineEventNote />  {elem}</td>   {/* Yahan aapka stopwatch ka time aayega */}
                </tr>
              );
            })}
                  </tbody>
                </table>
                
              </div>
             </>)
        }
      </div>
    </div>
  )
}

export default App
