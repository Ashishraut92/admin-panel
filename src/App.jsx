import React, { useState } from 'react'

const App = () => {
const [size, setSize] = useState(280)

  return (
    <div>
      <aside
      className=''
      style={{
        width: size
      }}
      >

      </aside>
    </div>
  )
}

export default App