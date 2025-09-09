import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPaste } from '../Redux/Slice';
import toast from 'react-hot-toast';




const Paste = () => {

  const [searchTerm, setsearchTerm] = useState("");
  const pastes = useSelector((state) => state.paste.pastes);
  console.log(pastes);

  const dispatch = useDispatch();
  const filterData = pastes.filter(
    (paste) => paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );
  function handleDelete(pasteId) {
    dispatch(removeFromPaste(pasteId));
  };



  return (
    <div>
      <input
        className='p-2 mb-4 bg-black rounded-2xl mt-5 min-w-[600px]'
        type="search"
        placeholder="search here"
        value={searchTerm}
        onChange={(e) => setsearchTerm(e.target.value)}
      />
      <div className='flex flex-col gap-5'>
        {filterData.length > 0 && filterData.map(
          (paste) => {
          return (
            <div className='border' key={paste?._id}>
              <div>
                {paste.title}
              </div>
              <div>
                {paste.content}
              </div>
              <div className='flex flex-row gap-4 place-content-evenly'>
                <button>
                  <a href={`/?pasteId=${paste?._id}`}>
                    Edit
                  </a>
                </button>
                <button>
                  <a href={`/pastes/${paste?._id}`}>view</a>
                  
                </button>
                <button onClick={() => handleDelete(paste?._id)} >
                  Delete
                </button>
                <button onClick={() => {
                  navigator.clipboard.writeText(paste?.content)
                  toast.success("copied to clipboard")
                }}>
                  Copy
                </button>
                  <button
                 onClick={() => {
                  navigator.clipboard.writeText(`${window.location.origin}/pastes/${paste?._id}`)
                  toast.success("Link copied to clipboard")
                }}>Share
                </button>
                
              </div>
              <div>
                {paste.createdAt}
              </div>
            </div>)
        }
        )}
      </div>
    </div>
  )
}

export default Paste


