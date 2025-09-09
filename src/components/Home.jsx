import React from 'react'
import { useState } from 'react'
import { Link } from 'react-router-dom';
import { useSearchParams } from 'react-router-dom';
import { addToPastes, updatePaste } from '../Redux/Slice';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react'


const Home = () => {
    const [title, setTitle] = useState('');
    const [value, setValue] = useState('');
    const [searchParam, setSearchParam] = useSearchParams("");
    const pasteId = searchParam.get("pasteId");
    const dispatch = useDispatch();
    const Pastes = useSelector((state) => state.paste.pastes);

 

    function CreatePaste() {

        const paste = {
            title: title,
            content: value,
            _id: pasteId ||
                Date.now().toString(36),
            createdAt: new Date().toISOString
                (),
        }

        if (pasteId) {
            dispatch(updatePaste(paste))
        }
        else {
            dispatch(addToPastes(paste))
        }

        setTitle("");
        setValue("");
        setSearchParam({});
        //   console.log(paste);
    }

       useEffect(() => {
        if (pasteId) {
            const paste = Pastes.find((p) => p._id === pasteId);
            if (paste) {
                setTitle(paste.title);
                setValue(paste.content);
                console.log(paste);
            }
        }
    }, [pasteId])

    return (
        <div>
            <div className='flex flex-row gap-4 place-content-between' >
                <input className='pl-4 rounded-2xl bg-black mt-2 w-[65%]'
                    type="text"
                    placeholder="Enter text here..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <div>
                    <button className='p-2 rounded-2xl mt-2 bg-black' onClick={CreatePaste} >
                        {pasteId ? "update paste" : "create my paste"}
                    </button>
                </div>
            </div>
            <div>
                <textarea className='pl-4 bg-black rounded-2xl mt-3 p-2 min-w-[500px]'
                    value={value}
                    placeholder='enter content here'
                    onChange={(e) => setValue(e.target.value)}
                    rows={10}
                />
            </div>
        </div>
    )
}

export default Home
