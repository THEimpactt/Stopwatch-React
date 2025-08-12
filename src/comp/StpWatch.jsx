import React, { useEffect, useRef, useState } from 'react'
import './bold.css'

export default function StpWatch() {
    const [running,setRunning]=useState(false)
    const [passedTime,setPassedTime]=useState(0)

    const intervalidRef= useRef(null)
    const strtTimeRef =useRef(0)

    useEffect(()=>{
        if(running){
            intervalidRef.current = setInterval(()=>{
                setPassedTime(Date.now() - strtTimeRef.current)
            },10)
        }
        return()=>{
            clearInterval(intervalidRef.current);
        }
    }, [running])

    let startTime=()=>{
        setRunning(true)
        strtTimeRef.current = Date.now() - passedTime;
    }
    let stopTime=()=>{
        setRunning(false)
    }
    let resetTime=()=>{
        setPassedTime(0)
        setRunning(false)
    }
    let formatTime=()=>{
        let hours = Math.floor(passedTime / (1000 * 60 * 60));
        let mins = Math.floor(passedTime / (1000 * 60)% 60);
        let secs = Math.floor(passedTime / (1000) % 60);
        let milisec = Math.floor(passedTime % 1000/10);

        mins =String(mins).padStart(2,"0");
        secs =String(secs).padStart(2,"0");
        milisec =String(milisec).padStart(2,"0");

        return `${mins}:${secs}:${milisec}`
    }
  return (
    <div className='container'>
      <h1>Stopwatch</h1>
      <span>{formatTime()}</span>
      <div className='keys'>
      <button className='srt' onClick={startTime}>Start</button>
      <button className='stp' onClick={stopTime}>Stop</button>
      <button className='rst' onClick={resetTime}>Reset</button>
      </div>
    </div>
  )
}
