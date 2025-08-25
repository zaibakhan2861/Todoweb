import React, { createContext, useState } from 'react'

export const modecontext=createContext();
function DataFetch({children}) {
     const [mode, setMode] = useState('dark');
    
      const toggleMode = () => {
        if (mode === 'dark') {
          setMode('light')
        } else {
          setMode('dark')
        }       
      }
  return (
    <>
      <modecontext.Provider value={{mode,toggleMode}}>{children}</modecontext.Provider>
    </>
  )
}

export default DataFetch
