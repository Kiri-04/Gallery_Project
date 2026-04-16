import React, { useEffect, useState } from 'react'
import axios from 'axios'

function App() {

  const [userdata, setuserdata] = useState([]);
  const [idx, setidx] = useState(1);


  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${idx}&limit=15`)
    setuserdata(response.data)
  }

  useEffect(function(){
    getData()
  },[idx])

  let printuserdata = <h3 className='text-gray-600 text-xl absolute top-1/2 left-1/2 translate-x-1/2 translate-y-1/2 font-semibold '>Loading...!</h3>
  
  if (userdata.length > 0) {
    printuserdata = userdata.map(function(elem, idx) {
      return (
        <div key={idx}>
          <a href={elem.url} target='_blank'>
            <div className='h-40 w-44 overflow-hidden rounded-xl'>
              <img 
                className='h-full w-full object-cover' 
                src={elem.download_url} 
                alt="" 
              />
            </div>
            <h2 className='font-bold text-lg'>{elem.author}</h2>
          </a>
        </div>
      )
    })
  }

  return (
    <div className='bg-black overflow-auto h-screen p-4 text-white'>
      <div className='flex flex-wrap h-[82%] gap-4 p-2'>
        {printuserdata}
      </div>
      <div className='flex justify-center items-center gap-5 p-4'>
        <button
         className='bg-amber-300 text-black text-sm cursor-pointer active:scale-95 rounded px-4 py-2 font-semibold'
         onClick={()=>{
          if(idx>1){
             setidx(idx-1)
             setuserdata([])
          }
         }}
         >
          Prev</button>
          <h2>Page{idx}</h2>
        <button
         className='bg-amber-300 text-black text-sm cursor-pointer active:scale-95 rounded px-4 py-2 font-semibold'
          onClick={()=>{
            setuserdata([])
            setidx(idx+1)
         
         }}
         >
          Next</button>
      </div>
    </div>
  )
}

export default App
