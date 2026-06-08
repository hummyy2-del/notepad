import React, { useState } from 'react'
import { X } from 'lucide-react';
   function App() {
      const [title,setTitle] = useState('')
      const [detail, setDetail] = useState('')
      const [task, setTask] = useState([])
      const [editIndex, setEditIndex] = useState(null)
    const submitHandler = (e) => {
      e.preventDefault()

    if (editIndex !== null) {
     const copyTask = [...task]

     copyTask[editIndex] = {
      title,
      detail
     }

    setTask(copyTask)
    setEditIndex(null)
     } else {
    const copyTask = [...task]

    copyTask.push({
      title,
      detail
    })

    setTask(copyTask)
  }

  setTitle('')
  setDetail('')
}

    const deleteNote = (idx)=>{
     const copyTask = [...task]
     copyTask.splice(idx,1)
     setTask(copyTask)

    }
    const editNote = (idx) => {
     setTitle(task[idx].title)
     setDetail(task[idx].detail)
     setEditIndex(idx)
     }

  return (
    <div 
    className='h-screen lg:flex bg-yellow-200 text-black'>
      
      <form 
      onSubmit= {(e) =>{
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

         <button type='submit'
         className='active:bg-amber-900 font-medium outline-none bg-amber-950 text-white px-5 w-full py-2 rounded'>
          {editIndex !== null ? "Update Note" : "Add Note"} 
         </button>

       </form>
        <div className=' border-l p-10 bg-yellow-200 lg:w-1/2 '>
         <h1 className='text-3xl font-bold'>Your notes</h1>
         <div className='flex gap-5 h-full justify-start items-start overflow-auto flex-wrap'>
             {task.map (function(elem, idx){ 
                return  <div key={idx} className="h-52 w-40 items-start flex justify-between flex-col text-black font-bold px-6 pt-4 pb-4 bg-cover bg-center bg-no-repeat bg-[url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')]" >
                 <div>  
                   <h3 className='leading-tight text-xl'> {elem.title} </h3>
                   <p className='mt-3 leading-tight font-medium text-gray-500'>{elem.detail}</p>
                 </div>
                 <div className="flex gap-2 w-full">
              
                 <button onClick = { ()=> {
                  deleteNote(idx)
                 }} 
                 className='w-full bg-red-500 text-white py-1 text-xs font-bold rounded active:scale-95'>
                  Delete
                  </button>
                 <button onClick={()=>{
                  editNote(idx) }}  className='w-full bg-gray-700 text-white py-1 text-xs font-bold rounded active:scale-95'> 
                  Edit
                  </button>
                   </div>         
          
            </div>
         })}
         
        </div>
    </div>
  </div>
  )
}
export default App

