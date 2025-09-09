
import React from 'react'
import { useState } from 'react'
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';


const ViewPaste = () => {

   const {id} = useParams();

   const allPastes = useSelector((state) => state.paste.pastes);
   const paste = allPastes.find((p) => p._id === id);





  return (
   <div>
            <div className='flex flex-row gap-4 place-content-between' >
                <input className='pl-4 rounded-2xl bg-black mt-2 w-[65%]'
                    type="text"
                    placeholder="Enter text here..."
                    value={paste.title}
                    disabled
                    onChange={(e) => setTitle(e.target.value)}
                />

                {/* <div>
                    <button className='p-2 rounded-2xl mt-2 bg-black' onClick={CreatePaste} >
                        {pasteId ? "update paste" : "create my paste"}
                    </button>
                </div> */}
            </div>
            <div>
                <textarea className='pl-4 bg-black rounded-2xl mt-3 p-2 min-w-[500px]'
                    value={paste.content}
                    placeholder='enter content here'
                    disabled
                    onChange={(e) => setValue(e.target.value)}
                    rows={10}
                />
            </div>
        </div>
    )
}

export default ViewPaste
