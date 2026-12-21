import { useCallback, useState, useEffect,useRef } from 'react'

import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [numallowed, setNumAllowed] = useState(false)
  const [charallowed, setCharAllowed] = useState(false) 
  const [password, setPassword] = useState('')
  //ref hook
  const passwordRef = useRef(null)
  const copypasswordtoclipboard = useCallback(() => {
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(password)
  }, [])
  console.log(copypasswordtoclipboard(`password`))
  const passwordGenerator = useCallback(() => {
   let pass =""
   let str = "ADFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"
   if(numallowed) str += "0123456789"
   if(charallowed) str += "!@#$%^&*()-+"
   for(let i=0; i < length; i++){
     let char = Math.floor(Math.random() * str.length + 1)
     pass += str.charAt(char)
   }
   setPassword(pass)
  }, [length, numallowed, charallowed, setPassword])
useEffect(() => {
  passwordGenerator()
}, [numallowed, charallowed, length, passwordGenerator])

  return (
    <>
    <div className="w-md mx-auto mt-10 p-4 bg-white rounded shadow-md">
     <h1 className="text-3xl font-bold mb-4">Password Generator</h1>
     <input 
      type="text"
      readOnly
      className="p-4 mb-4 border rounded"
      value={password}
      ref={passwordRef}
     />
     <button className="p-4 bg-amber-600 text-white rounded hover:bg-amber-800 ml-2 cursor-pointer" onClick={copypasswordtoclipboard}> 
       Copy to Clipboard
     </button>
     <input type="range"  min={1} max={12} value={length} onChange={(e) => setLength(parseInt(e.target.value))} />
     <label htmlFor="length" className="mr-2">Length: {length}</label>

     <input type="checkbox" id="numallowed" defaultChecked={numallowed} onChange={(e) => setNumAllowed(prev => !prev)} className="mr-2"/>
     <label htmlFor="numallowed">Allow Numbers</label>
     
     <input type="checkbox" id="charallowed" defaultChecked={charallowed} onChange={(e) => setCharAllowed(prev => !prev)} className="mr-2"/>
     <label htmlFor="charallowed">Allow Special Characters</label>
    </div>
    </>
  )
}

export default App
