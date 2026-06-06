import React, { useState } from 'react'
import { X } from 'lucide-react';
   function App() {
      const [title,setTitle] = useState('')
      const [detail, setDetail] = useState('')
      const [task, setTask] = useState([])
    const submitHandler = (e) => {
      e.preventDefault()

      const copyTask = [...task]
     copyTask.push({title,detail});
     console.log('task'); 
     setTask(copyTask)
      console.log(title);
      console.log(detail);
      setTitle('')
      setDetail('')
    }
    const deleteNote = (idx)=>{
     const copyTask = [...task]
     copyTask.splice(idx,1)
     setTask(copyTask)

    }

  return (
    <div className='h-screen lg:flex bg-black text-white   '>
      
      <form onSubmit= {(e) =>{
        submitHandler(e)
      }}  className='lg:w-1/2 flex items-start gap-4 p-10 flex-col'>

        <h1 className="text-3xl font-bold"> Add Notes</h1>

         <input 
          type="text" 
          className='font-medium outline-none px-5 w-full py-2 border-2 rounded' 
          placeholder='text...'
          value={title}
          onChange={(e) => {
            setTitle(e.target.value)
          }}
         />

         <textarea
          className='font-medium outline-none flex items-start flex-row px-5 h-32 w-full border-2 rounded' 
         type="text"
         placeholder='Write Details ' 
         value={detail}
          onChange={(e)=> {
            setDetail(e.target.value)
          }}
         />

         <button 
         className='active:bg-gray-200 font-medium outline-none bg-white text-black px-5 w-full py-2 rounded'>
          Add notes
         </button>

       </form>
        <div className=' border-l p-10 bg-gray-950 lg:w-1/2 '>
         <h1 className='text-3xl font-bold'>Your notes</h1>
         <div className='flex gap-5 h-full justify-start items-start overflow-auto flex-wrap'>
             {task.map (function(elem, idx){
                return  <div key={idx} className="h-52 w-40 items-start flex justify-between flex-col text-black font-bold py-6 px-4 bg-cover bg-[url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')] rounded-xl">
                 <div>
                   <h3 className='leading-tight text-xl'> {elem.title} </h3>
                   <p className='mt-3 leading-tight font-medium text-gray-500'>{elem.detail}</p>
                 </div>
                 <button onClick={()=>{
                  deleteNote(idx)
                 }} className='w-full bg-red-500 text-white py-1 text-xs font-bold rounded active:scale-95'>Delete Note</button>
          </div>
         })}
         
        </div>
    </div>
  </div>
  )
}

export default App

