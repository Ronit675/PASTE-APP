import React from 'react'
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom'

const ViewPaste = () => {
  const {id} = useParams();

  const allpastes = useSelector((state) => state.paste.pastes)
  const paste = allpastes.filter((p) => p._id === id)[0];

  return (
    <div>
    <div className='flex flex-row gap-7 place-content-between' >

    <input type='text' disabled placeholder='enter title here...' value={paste.title} onChange={(e) => setTitle(e.target.value)} className='p-1 rounded-2xl bg-indigo-500 mt-2 w-[66%] pl-4' />

    {/* <button onClick={createPaste} className='p-2 rounded-2xl mt-2'>
        {
            pasteId ? "Update" : "Create"
        }
    </button> */}

</div>
<div className='mt-8'>
    <textarea disabled className='rounded-2xl mt-4, min-w-[500px] p-4 bg-indigo-700'
    value={paste.content}placeholder='Enter Content Here' onChange={(e) => setValue(e.target.value)} rows={20}></textarea>
</div>
</div>
  )
}

export default ViewPaste