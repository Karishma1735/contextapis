// import React from 'react';
// import { ThemeProvider } from '../src/context/Themecontext.jsx';
// import ThemedComponent from '../src/components/ThemeComponent.jsx';

// const App = () => {
//   return (
//     <ThemeProvider>
//       <div style={{display:'flex' , flexDirection:'column' , justifyContent:'center',padding:"10px",alignItems:'center'}}>
//         <h1>Themed App</h1>
//         <ThemedComponent />
//       </div>
//     </ThemeProvider>
//   );
// };

// export default App;



import React, { useCallback, useId, useState } from 'react'


function App() {

  const [count , setcount] = useState(0)
  const [ num ,setnum] = useState(0)

  const id = useId
  console.log(id);
  

  const increaseCount = ()=>setcount(count=>count+1)
  const decreaseCount = useCallback(()=>setcount(count=>count-1),[count])
  const increasenum = useCallback(()=>setnum(num =>num+1),[num])
    console.log(count);
    
  return (
    <div><p>{count}</p>
    <p>{num}</p>

      <button onClick={increaseCount}>increase count</button>
      <button onClick={decreaseCount}>Decrease count</button>
      <button onClick={increasenum}>increase num</button>


    </div>
  )
}

export default App
