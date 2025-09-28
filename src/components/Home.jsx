import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useSearchParams } from 'react-router-dom'
import { addToPastes, updateToPastes } from '../redux/pasteSlice';

const Home = ()=> {
    const [title, setTitle] = useState('');
    const [value, setValue] = useState('');
    const [searchParams, setSearchParams] = useSearchParams();
    const pasteId = searchParams.get("pasteId");
    const dispatch = useDispatch();
    const allpastes = useSelector((state) => state.paste.pastes);
    useEffect(() => {
        if(pasteId){
            const paste = allpastes.find((p) => p._id === pasteId);
            setTitle(paste.title);
            setValue(paste.content)
        }
    }, [pasteId])
    function createPaste(){
        const paste = {
            title: title,
            content: value,
            _id: pasteId || Date.now().toString(36),
            createdAt: new Date().toISOString(),
        }


        if (pasteId) {
            //update
            dispatch(updateToPastes(paste));
        } else {
            //create
            dispatch(addToPastes(paste));
        }

        setTitle('');
        setValue('');
        setSearchParams({});
    }
    return (
        <div>
            <div className='flex flex-row gap-7 place-content-between' >

            <input type='text' placeholder='enter title here...' value={title} onChange={(e) => setTitle(e.target.value)} className='p-1 rounded-2xl bg-indigo-500 mt-2 w-[66%] pl-4' />

            <button onClick={createPaste} className='p-2 rounded-2xl mt-2'>
                {
                    pasteId ? "Update" : "Create"
                }
            </button>

        </div>
        <div className='mt-8'>
            <textarea className='rounded-2xl mt-4, min-w-[500px] p-4 bg-indigo-700'
            value={value}placeholder='Enter Content Here' onChange={(e) => setValue(e.target.value)} rows={20}></textarea>
        </div>
        </div>
    )
}

export default Home