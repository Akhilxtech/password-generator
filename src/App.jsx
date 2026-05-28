import { useRef } from 'react';
import { useCallback, useEffect, useState } from 'react'


function App() {
  const [length, setLength]=useState(8);
  const [number, setNumber]=useState(false);
  const [character, setCharacter]=useState(false);
  const [password, setPassword]=useState("");

  const passwordGeneretor=useCallback(()=>{
    let pass="";
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if(number) str+="0123456789"
    if(character) str+="`!@#$%^&*(){}_][";

    for(let i=1;i<=length;i++){
      let char= Math.floor(Math.random()*str.length + 1) // + 1 so that 0 na aye index
      pass+=str.charAt(char);
    }
    setPassword(pass)


  },[length, number, character, setPassword])

  const passwordRef=useRef(null)

  const passwordCopyToClipboard=useCallback(()=>{
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password);
  },[password,character])



  useEffect(()=>{
    passwordGeneretor()
  },[length,character,number])


  return (
    <div className="min-h-screen bg-[#FAF9F6] flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden font-sans selection:bg-black selection:text-white">
      {/* Hand-drawn blueprint grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e3e2dd_1px,transparent_1px),linear-gradient(to_bottom,#e3e2dd_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] opacity-70" />
      
      {/* Decorative notebook binder rings on left for extra sketch aesthetic */}
      <div className="hidden md:flex flex-col gap-8 absolute left-8 top-1/2 -translate-y-1/2 opacity-25">
        <div className="w-6 h-6 rounded-full border-4 border-black bg-transparent" />
        <div className="w-6 h-6 rounded-full border-4 border-black bg-transparent" />
        <div className="w-6 h-6 rounded-full border-4 border-black bg-transparent" />
        <div className="w-6 h-6 rounded-full border-4 border-black bg-transparent" />
      </div>

      {/* Main Hand-drawn Sketchbook Container */}
      <div className="w-full max-w-md sm:max-w-lg bg-white border-[3px] border-black rounded-[24px_12px_24px_16px]/[16px_24px_12px_24px] p-6 sm:p-9 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-2px] hover:translate-y-[-2px] relative transition-all duration-200">
        
        {/* Playful doodle line at the top */}
        <div className="absolute top-2 left-6 right-6 h-[2px] bg-black/10 border-b border-dashed border-black" />

        <h1 className="text-3xl sm:text-4xl font-extrabold text-black text-center mb-6 sm:mb-8 font-hand tracking-wider border-b-[3px] border-black border-dashed pb-3 select-none">
          Password Generator
        </h1>

        {/* Password Display Field */}
        <div className="flex items-center gap-2 sm:gap-3 bg-white border-[3px] border-black rounded-[14px_8px_14px_9px]/[9px_14px_8px_14px] p-2 mb-6 sm:mb-8 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] focus-within:translate-x-[-1px] focus-within:translate-y-[-1px] focus-within:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-150">
          <input 
            type="text"
            value={password}
            readOnly
            placeholder="password"
            ref={passwordRef}
            className="w-full min-w-0 bg-transparent border-none outline-none text-lg sm:text-xl font-mono text-black font-bold tracking-wider placeholder-black/30 px-3 sm:px-4 py-2 cursor-default select-all"
          />

          <button 
            className="px-5 sm:px-7 py-3 bg-black text-white hover:bg-white hover:text-black border-2 border-black font-hand font-extrabold text-sm sm:text-base rounded-[10px_6px_10px_7px]/[7px_10px_6px_10px] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none transition-all duration-150 cursor-pointer flex items-center justify-center shrink-0"
            onClick={passwordCopyToClipboard}
          >
            Copy
          </button>
        </div>

        {/* Option Panel Stack */}
        <div className="space-y-5 sm:space-y-6">
          {/* Slider Row */}
          <div className="flex flex-col gap-3.5 bg-white border-[2.5px] border-black rounded-[16px_9px_16px_10px]/[10px_16px_9px_16px] p-4 sm:p-5 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[-1px] hover:translate-y-[-1px] transition-all duration-150">
            <div className="flex justify-between items-center text-sm sm:text-base font-bold text-black font-sans">
              <span className="tracking-wide">Password Length</span>
              <span className="text-black font-extrabold bg-[#F5F4F0] border-2 border-black px-3 py-0.5 rounded-md text-xs sm:text-sm shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)]">
                {length}
              </span>
            </div>
            
            <input 
              type="range"
              min="8"
              max="100"
              value={length}
              onChange={(e)=>setLength(e.target.value)}
              className="w-full py-2"
            />
          </div>

          {/* Checklist Toggles */}
          <div className="grid grid-cols-2 gap-3.5 sm:gap-4">
            
            {/* Number Option Box */}
            <label className="flex items-center gap-3 bg-white border-[2.5px] border-black rounded-[14px_8px_14px_10px]/[10px_14px_8px_14px] p-3.5 sm:p-4 cursor-pointer shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all duration-150 select-none">
              <input 
                type="checkbox"
                defaultChecked={number}
                onChange={()=>{
                  setNumber((prev)=>!prev)
                }}
                className="w-5 h-5 rounded border-2 border-black bg-white checked:bg-black checked:border-black focus:ring-0 focus:ring-offset-0 cursor-pointer accent-black shrink-0"
              />
              <span className="text-sm sm:text-base font-extrabold text-black tracking-wide">Numbers</span>
            </label>

            {/* Character Option Box */}
            <label className="flex items-center gap-3 bg-white border-[2.5px] border-black rounded-[14px_8px_14px_10px]/[10px_14px_8px_14px] p-3.5 sm:p-4 cursor-pointer shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all duration-150 select-none">
              <input 
                type="checkbox"
                defaultChecked={character}
                onChange={()=>{
                  setCharacter((prev)=>!prev)
                }}
                className="w-5 h-5 rounded border-2 border-black bg-white checked:bg-black checked:border-black focus:ring-0 focus:ring-offset-0 cursor-pointer accent-black shrink-0"
              />
              <span className="text-sm sm:text-base font-extrabold text-black tracking-wide">Characters</span>
            </label>
            
          </div>
        </div>

      </div>
    </div>
  )
}

export default App
