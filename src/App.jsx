
import React, { useState } from 'react'

const App = () => {
  const [todo, settodo] = useState({ Id: 0, text: "" })
  const [storetodo, setstore] = useState([])
  function handelform(e) {
    let id = Date.now();
    setstore([...storetodo, { ...todo, Id: id }]);
  }
  function remove(id){
    setstore(storetodo.filter((itm)=>itm.Id!=id));
  }

  return (
    <div className='h-screen w-screen bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800 flex  items-center justify-center '>
      <div className=' h-[350px] w-[450px] border-2 bg-gradient-to-r from-fuchsia-50 via-fuchsia-100 to-fuchsia-200 rounded-2xl flex flex-col items-center justify-center gap-2'>
        <div className='flex gap-3  pt-3'>
            <input value={todo.text} className='mb- h-12 w-44 border-2 rounded-2xl' type='text' placeholder='type txt' onChange={(e) => settodo({ ...todo, text: e.target.value })}></input>
        <button className='mb- h-12 w-20 bg-blue-500 rounded-2xl' onClick={handelform} >Add</button>
        </div>
      <div className="flex-1 overflow-auto space-y-2">
        {storetodo.length >= 0 && (
            storetodo.map((itm) => (
                    <div key={itm.Id} className='h-15 w-60 bg-black rounded-2xl'>
              <div className='flex items-center justify-between '>
                <h1 className='text-amber-50 p-4' >{itm.text}</h1>
                <button className='text-amber-50 p-4' onClick={()=>remove(itm.Id)}>Remove</button>
              </div>
               </div>
            ))
        )}
        </div>
       
      </div>

    </div>
  )
  
}

export default App
