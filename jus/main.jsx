 const copyTask = [...task]
     copyTask.push({title,detail});
     console.log('task'); 
     setTask(copyTask)
      console.log(title);
      console.log(detail);
      setTitle('')
      setDetail('')
    }