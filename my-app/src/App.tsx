import { useState } from 'react'
import Card from './components/card'


import './App.css'

function App() {
  const [view, setView] = useState(0);

  return (
    <div className="container mx-auto">
    <div className="columns-1 sm:columns-3 gap-8">
    
    <Card title="Card 1"  buttontext="Learn More" view={view} setView={setView}/>
      <Card title="Card 2"  buttontext="View More" view={view} setView={setView}/>
      <Card title="Card 3"  buttontext=" More" view={view} setView={setView}/>

    </div>
    </div>
  )
}

export default App
