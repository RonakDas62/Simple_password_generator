import React, { useCallback, useEffect, useState } from 'react'

export default function App() {
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")

  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "~!@#$%^&*_-+=[]{}"

    for (let i = 0; i < length; i++) {
      let char = Math.floor(Math.random() * str.length)
      pass += str.charAt(char)
    }
    setPassword(pass)
  }, [length, numberAllowed, charAllowed])

  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, passwordGenerator])

  return (
    <div className="w-full h-screen bg-gradient-to-br from-purple-500 to-indigo-600 flex justify-center items-center">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-[350px]">
        <h1 className="text-2xl font-bold text-center text-gray-800 mb-4">
          Password Generator
        </h1>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={password}
            readOnly
            className="flex-1 px-3 py-2 border rounded-lg outline-none text-gray-700"
          />
          <button
            onClick={() => navigator.clipboard.writeText(password)}
            className="bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600 transition"
          >
            Copy
          </button>
        </div>

        <div className="mb-3">
          <input
            type="range"
            min={4}
            max={8}
            value={length}
            className="w-full cursor-pointer"
            onChange={(e) => setLength(e.target.value)}
          />
          <p className="text-sm text-gray-600 mt-1">
            Length: {length}
          </p>
        </div>

        <div className="flex justify-between text-sm text-gray-700">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={numberAllowed}
              onChange={() => setNumberAllowed((prev) => !prev)}
            />
            Numbers
          </label>

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={charAllowed}
              onChange={() => setCharAllowed((prev) => !prev)}
            />
            Charactors
          </label>
        </div>
      </div>
    </div>
  )
}