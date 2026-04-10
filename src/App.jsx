import React, { useState } from 'react'

const App = () => {
  const [num, setNum] = useState(0)

  function increaseNum() {
    setNum(num + 1)
  }

  function decreaseNum() {
    if (num > 0) {
      setNum(num - 1)
    }
  }

  function jump5Num() {
    setNum(num + 5)
  }

  function decrease5Num() {
    if (num >= 5) {
      setNum(num - 5)
    } else {
      setNum(0)
    }
  }

  function Reset() {
    setNum(0)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-80 text-center">
        
        {/* Number Display */}
        <h1 className="text-5xl font-bold text-gray-800 mb-6">
          {num}
        </h1>

        {/* Increase / Decrease */}
        <div className="flex gap-3 justify-center mb-4">
          <button
            onClick={increaseNum}
            className="px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 active:scale-95 transition"
          >
            Increase
          </button>

          <button
            onClick={decreaseNum}
            className="px-4 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 active:scale-95 transition"
          >
            Decrease
          </button>
        </div>

        {/* Increase / Decrease by 5 */}
        <div className="flex gap-3 justify-center mb-4">
          <button
            onClick={jump5Num}
            className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 active:scale-95 transition"
          >
            +5
          </button>

          <button
            onClick={decrease5Num}
            className="px-4 py-2 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 active:scale-95 transition"
          >
            -5
          </button>
        </div>

        {/* Reset */}
        <button
          onClick={Reset}
          className="w-full px-4 py-2 bg-gray-800 text-white font-semibold rounded-lg hover:bg-black active:scale-95 transition"
        >
          Reset
        </button>

      </div>
    </div>
  )
}

export default App
