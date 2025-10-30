import React, { createContext, useContext, useState } from 'react'

const Themecontext = createContext()
const ThemeProvider = ({children}) =>{
    const [theme,setTheme] = useState();

    const toggleTheme = ()=>{
        setTheme((prevtheme)=>prevtheme==='light'?'dark':'light')
    }

    return(
        <Themecontext.Provider value={{theme,toggleTheme}}>
            {children}
        </Themecontext.Provider>
    )

}

// const useTheme = ()=>{
//     return useContext(Themecontext)
// }

export {ThemeProvider , Themecontext}