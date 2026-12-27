import { useState, useCallback, useEffect,useRef } from 'react'

import './index.css'


function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")
  const passwordRef=useRef(null)

  const generetor = useCallback(() => {
    var pass = "";
    var str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "@#$&*";
    for (let i = 1; i <= length; i++) {
      var char = Math.floor(Math.random() * str.length)
      pass += str.charAt(char)

    }

    setPassword(pass);

  }, [length, numberAllowed, charAllowed, setPassword]);
  const copyPasswordToClickboard=useCallback(()=>{
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  },[password])


  useEffect(() => (generetor()), [length, , numberAllowed, charAllowed, generetor]);

  
return (
  <div className="min-h-screen bg-black flex justify-center items-start px-4">

    <div className="w-full max-w-2xl mt-8 bg-slate-800 rounded-xl p-6 shadow-lg">

      <h1 className="text-white text-2xl font-semibold text-center mb-5">
        Password Generator
      </h1>

      {/* Password input and copy button */}
      <div className="flex w-full mb-8">

        <input
          type="text"
          value={password}
          readOnly
          ref={passwordRef}
          className="w-full px-4 py-3 text-xl text-orange-600 bg-white rounded-l-xl outline-none"
        />

        <button
          onClick={copyPasswordToClickboard}
          className="bg-blue-700 hover:bg-blue-800 text-white px-6 rounded-r-xl uppercase font-semibold transition-colors"
        >
          Copy
        </button>

      </div>

      {/* Range and checkboxes */}
      <div className="flex flex-wrap items-center gap-3">

        {/* Range */}
        <div className="flex items-center gap-2">

          <input
            type="range"
            name="range"
            id="range"
            min={6}
            max={100}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-36 cursor-pointer accent-blue-600"
          />

          <label htmlFor="range" className="text-orange-500 text-lg">
            Length: <span>{length}</span>
          </label>

        </div>

        {/* Number checkbox */}
        <div className="flex items-center gap-2">

          <input
            type="checkbox"
            checked={numberAllowed}
            onChange={() => setNumberAllowed(prev => !prev)}
            id="numberAllowed"
            className="w-4 h-4 accent-blue-600 cursor-pointer"
          />

          <label htmlFor="numberAllowed" className="text-orange-500 text-lg cursor-pointer">
            Numbers
          </label>

        </div>

        {/* Character checkbox */}
        <div className="flex items-center gap-2">

          <input
            type="checkbox"
            checked={charAllowed}
            onChange={() => setCharAllowed(prev => !prev)}
            id="setCharAllowed"
            className="w-4 h-4 accent-blue-600 cursor-pointer"
          />

          <label htmlFor="setCharAllowed" className="text-orange-500 text-lg cursor-pointer">
            Characters
          </label>

        </div>

      </div>

    </div>

  </div>
)

}

export default App
