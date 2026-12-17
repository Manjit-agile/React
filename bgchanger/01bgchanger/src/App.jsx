import { useState } from 'react'


function App() {
  const [color, setColor] = useState("Olive")

  return (
    <>
    <div className="h-screen w-screen flex flex-col justify-center items-center" style={{backgroundColor: color}}>
      
        <div className="flex flex-wrap justify-center items-center gap-2 rounded-4xl bg-white bottom-12 p-4 shadow-lg">
          <button className="bg-red text-white px-4 py-2 rounded-lg" style={{backgroundColor: "red"}} onClick={() => setColor("red")}>Red</button>
           <button className="bg-green text-white px-4 py-2 rounded-lg" style={{backgroundColor: "green"}} onClick={() => setColor("green")}>Blue</button>
            <button className="bg-blue text-white px-4 py-2 rounded-lg" style={{backgroundColor: "blue"}} onClick={() => setColor("blue")}>Green</button>
        </div>
        
  
    </div>
    </>
  )
}

export default App
