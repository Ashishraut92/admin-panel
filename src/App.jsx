import { AlignLeft } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import { useMediaQuery } from 'react-responsive'


const App = () => {
  const [size, setSize] = useState(280)
  const isTabletOrMobile = useMediaQuery({ query: '(max-width: 1224px)' })

    const handleOpen = ()=>{
      setSize(size === 0 ? 280 : 0)
    }
 useEffect(()=>{
    if(isTabletOrMobile){
      setSize(0)
    }
    else{
      setSize(280)
    }
 }, [isTabletOrMobile])
  return (
    <div>
      <aside
      className='fixed top-0 left-0 h-full bg-gradient-to-br from-indigo-600 via-blue-600 to-indigo-600'
      style={{
        width: size,
        transition: "0.3s"
      }}
      >

      </aside>
      <section
      style={{
        marginLeft: size,
        transition: "0.3s"
      }}
      >
        <nav className='sticky top-0 left-0 bg-rose-600 w-full p-4'>
        <button className='hover:bg-rose-500 p-2 rounded' onClick={handleOpen}>
          <AlignLeft className='text-white' />
        </button>
        </nav>
        <div className='p-8'>
        <h1 className='text-3xl font-bold'>My Admin Layout</h1>
        <div className='h-[3000px]'>
        </div>
        

        </div>
      </section>

    </div>
  )
}

export default App