import React, { useState } from 'react'

const App = () => {
  const [todo, settodo] = useState([])
  const [storetodo, setstore] = useState({Id:0,text:""})

  function handeliput(e) {
    e.preventDefault()
    console.log(e)
    let id=Date.now()
    settodo([...todo, {...storetodo,Id:id}])
    // setstore("")
  }

  return (
    
    <div className="gap-5 h-screen w-screen flex  items-center justify-center bg-gradient-to-r from-blue-500 via-blue-600 to-blue-800">
      <div >
        <input className='h-12 w-42 border-2' type='text' placeholder='type text' onChange={(e) => setstore({...storetodo,text:e.target.value})}></input>
        <button className='  h-12 w-12 bg-blue-900 text-amber-50' onClick={handeliput}>Add</button>
         {
          todo.length>0&&(
            <div>
              {todo.map((itm)=>(
                   <h1 key={itm.Id}>{itm.text}</h1>
              ))}
            </div>
          )
      }
      </div>
    </div>
     
  )
}

export default App
