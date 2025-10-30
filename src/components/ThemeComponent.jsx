import React, { useContext } from 'react'
import { Themecontext } from '../context/Themecontext'
// import { useTheme } from '../context/Themecontext'

const ThemeComponent =() => {
    // const usetheme = useContext()

    const {theme , toggleTheme} = useContext(Themecontext)
    return(
        <div style={{background:theme==='light'?'#fff':'#333',color:theme==='light'?'#333':'#fff',padding:"20px"}}>
            <h2>THEME COMPONENT</h2>
             <p>Current Theme :{theme}</p>
             <button onClick={toggleTheme}>Toggle</button>
        </div>
    )

}

export default ThemeComponent